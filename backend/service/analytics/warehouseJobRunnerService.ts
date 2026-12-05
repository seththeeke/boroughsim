import { setTimeout as delayMs } from "node:timers/promises";
import { ulid } from "ulid";
import { AthenaClient } from "@aws-sdk/client-athena";
import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { logError, logInfo } from "../../logger";
import { requireEnv } from "../../env";
import type { WarehouseJobRunsDao } from "../../dao/analytics/warehouseJobRunsDao";
import { getWarehouseJobRunsDao } from "../../dao/analytics/getWarehouseJobRunsDao";
import { NotFoundError } from "../../models/errors";
import { MAX_JOB_RETRIES, type WarehouseJobRun, type WarehouseJobRunTrigger } from "../../models/warehouseJobRun";
import type { JobResult } from "../../models/jobResult";
import type { WarehouseJob } from "../../models/warehouseJob";
import { runAthenaQuery, type AthenaQueryResult } from "./runAthenaQuery";

const QUERY_POLL_INTERVAL_MS = 2_000;
const QUERY_MAX_WAIT_MS = 120_000;

export interface WarehouseJobRunnerDeps {
  jobRunsDao?: WarehouseJobRunsDao;
  athenaClient?: AthenaClient;
  s3Client?: S3Client;
  resultsBucket?: string;
  database?: string;
  workgroup?: string;
  now?: () => Date;
  sleep?: (ms: number) => Promise<void>;
}

interface ResolvedDeps {
  jobRunsDao: WarehouseJobRunsDao;
  athenaClient: AthenaClient;
  s3Client: S3Client;
  resultsBucket: string;
  database: string;
  workgroup: string;
  now: () => Date;
  sleep: (ms: number) => Promise<void>;
}

function resolve(deps: WarehouseJobRunnerDeps): ResolvedDeps {
  return {
    jobRunsDao: deps.jobRunsDao ?? getWarehouseJobRunsDao(),
    athenaClient: deps.athenaClient ?? new AthenaClient({}),
    s3Client: deps.s3Client ?? new S3Client({}),
    resultsBucket: deps.resultsBucket ?? requireEnv("JOB_RESULTS_BUCKET"),
    database: deps.database ?? requireEnv("WAREHOUSE_DATABASE_NAME"),
    workgroup: deps.workgroup ?? requireEnv("ATHENA_WORKGROUP"),
    now: deps.now ?? (() => new Date()),
    sleep: deps.sleep ?? delayMs,
  };
}

/**
 * Resolves one job's `{name, sql}` for a run (`7-data-warehousing.md`
 * §8, Leg 8) — a DDB definition lookup (`job_run_id = DEF#<name>`) plus
 * an S3 fetch of its SQL text, replacing the pre-Leg-8 static
 * `WAREHOUSE_JOBS` manifest.
 *
 * @throws {@link NotFoundError} if the definition is gone (deleted
 * between its schedule firing and this Lambda starting — a narrow,
 * accepted race).
 */
async function resolveJob(d: ResolvedDeps, jobName: string): Promise<WarehouseJob> {
  const definition = await d.jobRunsDao.getDefinition(jobName);
  if (!definition) {
    throw new NotFoundError(`No job named "${jobName}" — its definition may have been deleted`);
  }
  const response = await d.s3Client.send(
    new GetObjectCommand({ Bucket: d.resultsBucket, Key: definition.sql_s3_key })
  );
  const sql = (await response.Body?.transformToString()) ?? "";
  return { name: jobName, sql };
}

/**
 * Whether this run of a given job is a fresh scheduled run or a retry of
 * its last one (`7-data-warehousing.md` §9): a retry only if that job's
 * most recent run FAILED and hasn't hit `MAX_JOB_RETRIES`.
 */
function retryDecision(latest: WarehouseJobRun | null): {
  trigger: WarehouseJobRunTrigger;
  retryCount: number;
  retriedFrom: string | null;
} {
  if (latest && latest.status === "FAILED" && latest.retry_count < MAX_JOB_RETRIES) {
    return { trigger: "RETRY", retryCount: latest.retry_count + 1, retriedFrom: latest.job_run_id };
  }
  return { trigger: "SCHEDULED", retryCount: 0, retriedFrom: null };
}

/* No `maxRows`: a job's resultset is written whole, so every result page is fetched. */
function runJobQuery(d: ResolvedDeps, sql: string): Promise<AthenaQueryResult> {
  return runAthenaQuery(d.athenaClient, {
    sql,
    workgroup: d.workgroup,
    database: d.database,
    pollIntervalMs: QUERY_POLL_INTERVAL_MS,
    maxWaitMs: QUERY_MAX_WAIT_MS,
    sleep: d.sleep,
    startedLogEvent: "WarehouseJobAthenaStarted",
  });
}

/** `job-results/job_name=<job>/run_date=<date>/result.json` — the S3 key for one run's resultset (§11). */
function resultKey(jobName: string, runDate: string): string {
  return `job-results/job_name=${jobName}/run_date=${runDate}/result.json`;
}

function buildEnvelope(
  job: WarehouseJob,
  jobRunId: string,
  runDate: string,
  computedAt: string,
  athena: AthenaQueryResult
): JobResult {
  const names = athena.columns.map((c) => c.name);
  return {
    job_name: job.name,
    job_run_id: jobRunId,
    run_date: runDate,
    computed_at: computedAt,
    columns: athena.columns,
    rows: athena.rows.map((row) => Object.fromEntries(names.map((name, i) => [name, row[i] ?? ""]))),
  };
}

async function runOneJob(d: ResolvedDeps, job: WarehouseJob): Promise<WarehouseJobRun> {
  const startedAt = d.now().toISOString();
  const runDate = startedAt.slice(0, 10);

  const latest = await d.jobRunsDao.getLatestRunForJob(job.name);
  const decision = retryDecision(latest);
  logInfo("WarehouseJobStarted", { jobName: job.name, ...decision });

  let run: WarehouseJobRun = {
    job_run_id: ulid(),
    record_type: "RUN",
    job_name: job.name,
    status: "RUNNING",
    trigger: decision.trigger,
    started_at: startedAt,
    completed_at: null,
    execution_ref: null,
    result_location: null,
    row_count: null,
    error_message: null,
    retry_count: decision.retryCount,
    retried_from_job_run_id: decision.retriedFrom,
    data_scanned_bytes: null,
    engine_execution_time_ms: null,
    query_queue_time_ms: null,
  };
  await d.jobRunsDao.putJobRun(run);

  try {
    const athena = await runJobQuery(d, job.sql);
    const computedAt = d.now().toISOString();

    const key = resultKey(job.name, runDate);
    const envelope = buildEnvelope(job, run.job_run_id, runDate, computedAt, athena);
    await d.s3Client.send(
      new PutObjectCommand({
        Bucket: d.resultsBucket,
        Key: key,
        Body: JSON.stringify(envelope),
        ContentType: "application/json",
      })
    );
    const resultLocation = `s3://${d.resultsBucket}/${key}`;
    logInfo("WarehouseJobResultWritten", {
      jobRunId: run.job_run_id,
      jobName: job.name,
      resultLocation,
      rowCount: athena.rows.length,
    });

    run = {
      ...run,
      status: "SUCCEEDED",
      completed_at: d.now().toISOString(),
      execution_ref: athena.queryExecutionId,
      result_location: resultLocation,
      row_count: athena.rows.length,
      ...athena.stats,
    };
    await d.jobRunsDao.putJobRun(run);
    logInfo("WarehouseJobSucceeded", { jobRunId: run.job_run_id, jobName: job.name, ...athena.stats });
    return run;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logError("WarehouseJobFailed", { jobRunId: run.job_run_id, jobName: job.name, error: message });
    run = { ...run, status: "FAILED", completed_at: d.now().toISOString(), error_message: message };
    await d.jobRunsDao.putJobRun(run);
    return run;
  }
}

/**
 * One invocation, scoped to the one job its own EventBridge Scheduler
 * schedule fired for (`7-data-warehousing.md` §8, Leg 8). Resolves the
 * definition + SQL (throws `NotFoundError`, no row written, if it's
 * gone), then runs it as before: Athena, the resultset envelope to S3,
 * the run recorded in `WarehouseJobRuns`. A job's own SQL failure is a
 * `FAILED` row, not a throw — only a runner-level fault throws.
 */
export async function runWarehouseJob(jobName: string, deps: WarehouseJobRunnerDeps = {}): Promise<WarehouseJobRun> {
  const d = resolve(deps);
  logInfo("WarehouseJobRunnerStarted", { jobName });

  const job = await resolveJob(d, jobName);
  const run = await runOneJob(d, job);

  logInfo("WarehouseJobRunnerCompleted", { jobName, status: run.status });
  return run;
}

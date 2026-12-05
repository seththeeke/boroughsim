import { setTimeout as delayMs } from "node:timers/promises";
import { AthenaClient } from "@aws-sdk/client-athena";
import { logInfo } from "../../logger";
import { runAthenaQuery } from "./runAthenaQuery";
import { requireEnv } from "../../env";
import { ValidationError } from "../../models/errors";
import type { AdHocQueryResult } from "../../models/adHocQueryResult";

/*
 * The controller's fast, honest reject for an obvious mistake — not the
 * real enforcement boundary. IAM (this Lambda's scoped role, §15) is what
 * actually prevents a mutation; this just gives a clear 400 for the
 * common case of someone pasting a write statement.
 */
const READ_ONLY_LEADING_KEYWORDS = ["SELECT", "WITH", "SHOW", "DESCRIBE", "EXPLAIN"];

/* Leading whitespace, `-- line` comments, and `/* block *\/` comments — skipped before reading the first keyword. */
const LEADING_COMMENTS = /^(?:\s+|--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)*/;

/**
 * True if `sql`'s first keyword is one of the read-only statement types
 * this console allows. Leading comments are skipped, so a query that
 * opens with a header comment (e.g. docs/v1-wbr.sql) still passes.
 */
export function isReadOnlyStatement(sql: string): boolean {
  const firstKeyword = sql.replace(LEADING_COMMENTS, "").split(/\s+/)[0]?.toUpperCase() ?? "";
  return READ_ONLY_LEADING_KEYWORDS.includes(firstKeyword);
}

/*
 * Synchronous over API Gateway HTTP API's fixed 29s integration ceiling
 * (7-data-warehousing.md §12a) — 20s query budget, polled faster than the
 * daily job runner's 2s interval since this is a human waiting on a
 * result, not an unattended nightly run.
 */
const QUERY_POLL_INTERVAL_MS = 500;
const QUERY_MAX_WAIT_MS = 20_000;
/** GetQueryResults' row cap for this console — a human reading a table, not exporting a dataset. */
const MAX_ROWS = 500;

export interface AdHocQueryDeps {
  athenaClient?: AthenaClient;
  workgroup?: string;
  database?: string;
  sleep?: (ms: number) => Promise<void>;
}

interface ResolvedDeps {
  athenaClient: AthenaClient;
  workgroup: string;
  database: string;
  sleep: (ms: number) => Promise<void>;
}

function resolve(deps: AdHocQueryDeps): ResolvedDeps {
  return {
    athenaClient: deps.athenaClient ?? new AthenaClient({}),
    workgroup: deps.workgroup ?? requireEnv("AD_HOC_ATHENA_WORKGROUP"),
    database: deps.database ?? requireEnv("WAREHOUSE_DATABASE_NAME"),
    sleep: deps.sleep ?? delayMs,
  };
}

/**
 * Runs one admin-supplied ad-hoc SQL query against the warehouse
 * (`7-data-warehousing.md` §12a, Leg 7): rejects anything that isn't
 * `SELECT`/`WITH`/`SHOW`/`DESCRIBE`/`EXPLAIN`, then runs it through the
 * shared `runAthenaQuery` loop on the dedicated `Nyc311AdHocQueries`
 * workgroup, at a shorter timeout than the job runner's since a human is
 * waiting synchronously. Rows capped at 500; `truncated` reflects whether
 * Athena had more.
 */
export async function runAdHocQuery(sql: string, deps: AdHocQueryDeps = {}): Promise<AdHocQueryResult> {
  if (!isReadOnlyStatement(sql)) {
    throw new ValidationError("Only SELECT/WITH/SHOW/DESCRIBE/EXPLAIN statements are allowed");
  }

  const d = resolve(deps);
  const athena = await runAthenaQuery(d.athenaClient, {
    sql,
    workgroup: d.workgroup,
    database: d.database,
    pollIntervalMs: QUERY_POLL_INTERVAL_MS,
    maxWaitMs: QUERY_MAX_WAIT_MS,
    sleep: d.sleep,
    maxRows: MAX_ROWS,
    startedLogEvent: "AdHocQueryStarted",
    timeoutMessage: `Ad-hoc query timed out after ${QUERY_MAX_WAIT_MS}ms — narrow the query and try again`,
  });

  const names = athena.columns.map((c) => c.name);
  const rows = athena.rows.map((values) => Object.fromEntries(names.map((name, i) => [name, values[i] ?? ""])));
  const result: AdHocQueryResult = {
    columns: athena.columns,
    rows,
    row_count: rows.length,
    truncated: athena.truncated,
    data_scanned_bytes: athena.stats.data_scanned_bytes,
    engine_execution_time_ms: athena.stats.engine_execution_time_ms,
  };
  logInfo("AdHocQuerySucceeded", {
    queryExecutionId: athena.queryExecutionId,
    rowCount: result.row_count,
    truncated: result.truncated,
  });
  return result;
}

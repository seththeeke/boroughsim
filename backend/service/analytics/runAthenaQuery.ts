import {
  type AthenaClient,
  StartQueryExecutionCommand,
  GetQueryExecutionCommand,
  GetQueryResultsCommand,
  type Row,
} from "@aws-sdk/client-athena";
import { logInfo } from "../../logger";

export interface AthenaQueryOptions {
  sql: string;
  workgroup: string;
  database: string;
  pollIntervalMs: number;
  maxWaitMs: number;
  sleep: (ms: number) => Promise<void>;
  /** Cap on data rows: one page of `maxRows + 1` (the header row), `truncated` if Athena had more. Omit to page through every row. */
  maxRows?: number;
  /** Log event name for the query start, so each caller's logs keep their own name. */
  startedLogEvent: string;
  /** Message for the timeout error; defaults to a generic one. */
  timeoutMessage?: string;
}

export interface AthenaQueryColumn {
  name: string;
  type: string;
}

export interface AthenaQueryResult {
  queryExecutionId: string;
  columns: AthenaQueryColumn[];
  rows: string[][];
  truncated: boolean;
  stats: {
    data_scanned_bytes: number | null;
    engine_execution_time_ms: number | null;
    query_queue_time_ms: number | null;
  };
}

/**
 * The one Athena start → poll → fetch loop (#282). Callers keep their own
 * timing and row shape; this returns positional rows with the header row
 * dropped. Without `maxRows` it follows `NextToken` to the end, so a
 * result over one page is never silently cut short.
 *
 * @throws Error on FAILED/CANCELLED (with Athena's reason) or on timeout.
 */
export async function runAthenaQuery(client: AthenaClient, opts: AthenaQueryOptions): Promise<AthenaQueryResult> {
  const start = await client.send(
    new StartQueryExecutionCommand({
      QueryString: opts.sql,
      WorkGroup: opts.workgroup,
      QueryExecutionContext: { Database: opts.database },
    })
  );
  const queryExecutionId = start.QueryExecutionId ?? "";
  logInfo(opts.startedLogEvent, { queryExecutionId });

  let waited = 0;
  for (;;) {
    const exec = await client.send(new GetQueryExecutionCommand({ QueryExecutionId: queryExecutionId }));
    const state = exec.QueryExecution?.Status?.State;

    if (state === "SUCCEEDED") {
      const s = exec.QueryExecution?.Statistics;
      const fetched = await fetchResults(client, queryExecutionId, opts.maxRows);
      return {
        queryExecutionId,
        ...fetched,
        stats: {
          data_scanned_bytes: s?.DataScannedInBytes ?? null,
          engine_execution_time_ms: s?.EngineExecutionTimeInMillis ?? null,
          query_queue_time_ms: s?.QueryQueueTimeInMillis ?? null,
        },
      };
    }

    if (state === "FAILED" || state === "CANCELLED") {
      const reason = exec.QueryExecution?.Status?.StateChangeReason ?? "unknown";
      throw new Error(`Athena query ${state}: ${reason}`);
    }

    if (waited >= opts.maxWaitMs) {
      throw new Error(opts.timeoutMessage ?? `Athena query timed out after ${opts.maxWaitMs}ms`);
    }
    await opts.sleep(opts.pollIntervalMs);
    waited += opts.pollIntervalMs;
  }
}

/** Reads the results: one capped page when `maxRows` is set, otherwise every page. Only page 1 carries the header row. */
async function fetchResults(
  client: AthenaClient,
  queryExecutionId: string,
  maxRows: number | undefined
): Promise<Pick<AthenaQueryResult, "columns" | "rows" | "truncated">> {
  let columns: AthenaQueryColumn[] = [];
  const rawRows: Row[] = [];
  let nextToken: string | undefined;
  let page = 0;
  do {
    const results = await client.send(
      new GetQueryResultsCommand({
        QueryExecutionId: queryExecutionId,
        NextToken: nextToken,
        MaxResults: maxRows === undefined ? undefined : maxRows + 1,
      })
    );
    const pageRows = results.ResultSet?.Rows ?? [];
    if (page === 0) {
      columns = (results.ResultSet?.ResultSetMetadata?.ColumnInfo ?? []).map((c) => ({
        name: c.Name ?? "",
        type: c.Type ?? "",
      }));
      rawRows.push(...pageRows.slice(1));
    } else {
      rawRows.push(...pageRows);
    }
    nextToken = results.NextToken;
    page += 1;
    logInfo("AthenaResultsPageFetched", { queryExecutionId, page, rows: pageRows.length, more: Boolean(nextToken) });
  } while (nextToken && maxRows === undefined);

  return {
    columns,
    rows: rawRows.map((r) => (r.Data ?? []).map((c) => c.VarCharValue ?? "")),
    truncated: Boolean(nextToken),
  };
}

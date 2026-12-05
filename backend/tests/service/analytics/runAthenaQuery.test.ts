import {
  AthenaClient,
  StartQueryExecutionCommand,
  GetQueryExecutionCommand,
  GetQueryResultsCommand,
} from "@aws-sdk/client-athena";
import { mockClient } from "aws-sdk-client-mock";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { runAthenaQuery, type AthenaQueryOptions } from "../../../service/analytics/runAthenaQuery";

const athenaMock = mockClient(AthenaClient);
const client = new AthenaClient({});

const BASE: AthenaQueryOptions = {
  sql: "SELECT stage FROM order_snapshots",
  workgroup: "wg",
  database: "db",
  pollIntervalMs: 10,
  maxWaitMs: 30,
  sleep: async () => {},
  startedLogEvent: "TestQueryStarted",
};

const HEADER = { Data: [{ VarCharValue: "stage" }] };
const row = (v: string): { Data: { VarCharValue: string }[] } => ({ Data: [{ VarCharValue: v }] });
const META = { ResultSetMetadata: { ColumnInfo: [{ Name: "stage", Type: "varchar" }] } };

beforeEach(() => {
  athenaMock.reset();
  athenaMock.on(StartQueryExecutionCommand).resolves({ QueryExecutionId: "q-1" });
  athenaMock.on(GetQueryExecutionCommand).resolves({
    QueryExecution: {
      Status: { State: "SUCCEEDED" },
      Statistics: { DataScannedInBytes: 1, EngineExecutionTimeInMillis: 2, QueryQueueTimeInMillis: 3 },
    },
  });
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("runAthenaQuery", () => {
  it("starts the query on the given workgroup/database and returns all three stats", async () => {
    athenaMock.on(GetQueryResultsCommand).resolves({ ResultSet: { ...META, Rows: [HEADER, row("SCHEDULE")] } });

    const result = await runAthenaQuery(client, BASE);

    expect(athenaMock.commandCalls(StartQueryExecutionCommand)[0].args[0].input).toEqual({
      QueryString: BASE.sql,
      WorkGroup: "wg",
      QueryExecutionContext: { Database: "db" },
    });
    expect(result).toEqual({
      queryExecutionId: "q-1",
      columns: [{ name: "stage", type: "varchar" }],
      rows: [["SCHEDULE"]],
      truncated: false,
      stats: { data_scanned_bytes: 1, engine_execution_time_ms: 2, query_queue_time_ms: 3 },
    });
  });

  it("with maxRows: fetches one page of maxRows + 1 and reports truncated when Athena has more", async () => {
    athenaMock
      .on(GetQueryResultsCommand)
      .resolves({ ResultSet: { ...META, Rows: [HEADER, row("A"), row("B")] }, NextToken: "more" });

    const result = await runAthenaQuery(client, { ...BASE, maxRows: 2 });

    const calls = athenaMock.commandCalls(GetQueryResultsCommand);
    expect(calls).toHaveLength(1);
    expect(calls[0].args[0].input.MaxResults).toBe(3);
    expect(result.rows).toEqual([["A"], ["B"]]);
    expect(result.truncated).toBe(true);
  });

  it("without maxRows: follows NextToken to the end; only page 1's header row is dropped", async () => {
    athenaMock
      .on(GetQueryResultsCommand)
      .resolvesOnce({ ResultSet: { ...META, Rows: [HEADER, row("A")] }, NextToken: "p2" })
      .resolvesOnce({ ResultSet: { Rows: [row("B")] }, NextToken: "p3" })
      .resolvesOnce({});

    const result = await runAthenaQuery(client, BASE);

    const inputs = athenaMock.commandCalls(GetQueryResultsCommand).map((c) => c.args[0].input);
    expect(inputs.map((i) => i.NextToken)).toEqual([undefined, "p2", "p3"]);
    expect(inputs.every((i) => i.MaxResults === undefined)).toBe(true);
    expect(result.rows).toEqual([["A"], ["B"]]);
    expect(result.truncated).toBe(false);
  });

  it("throws the default timeout message when no timeoutMessage is given", async () => {
    athenaMock.on(GetQueryExecutionCommand).resolves({ QueryExecution: { Status: { State: "RUNNING" } } });

    await expect(runAthenaQuery(client, BASE)).rejects.toThrow("Athena query timed out after 30ms");
  });

  it("throws the caller's timeoutMessage when one is given", async () => {
    athenaMock.on(GetQueryExecutionCommand).resolves({ QueryExecution: { Status: { State: "QUEUED" } } });

    await expect(runAthenaQuery(client, { ...BASE, timeoutMessage: "too slow" })).rejects.toThrow("too slow");
  });

  it("throws with Athena's reason on FAILED", async () => {
    athenaMock
      .on(GetQueryExecutionCommand)
      .resolves({ QueryExecution: { Status: { State: "FAILED", StateChangeReason: "SYNTAX_ERROR" } } });

    await expect(runAthenaQuery(client, BASE)).rejects.toThrow("Athena query FAILED: SYNTAX_ERROR");
  });
});

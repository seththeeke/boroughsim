import { TransactionCanceledException } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, TransactWriteCommand } from "@aws-sdk/lib-dynamodb";
import { mockClient } from "aws-sdk-client-mock";
import { beforeEach, describe, expect, it } from "vitest";
import { transactWrite } from "../../dao/transactWrite";
import { TerminalError } from "../../models/errors";

const ddbMock = mockClient(DynamoDBDocumentClient);
const client = ddbMock as unknown as DynamoDBDocumentClient;
const input = { TransactItems: [{ Put: { TableName: "T", Item: { id: "1" }, ConditionExpression: "attribute_not_exists(id)" } }] };

beforeEach(() => ddbMock.reset());

describe("transactWrite", () => {
  it("sends the transaction as given", async () => {
    ddbMock.on(TransactWriteCommand).resolves({});
    await transactWrite(client, input, "conflict");
    expect(ddbMock.commandCalls(TransactWriteCommand)[0].args[0].input).toEqual(input);
  });

  it("turns a cancelled transaction into a TerminalError carrying the cause", async () => {
    const cancelled = new TransactionCanceledException({ message: "cancelled", $metadata: {} });
    ddbMock.on(TransactWriteCommand).rejects(cancelled);
    const err = await transactWrite(client, input, "row 1 conflicts").catch((e: unknown) => e);
    expect(err).toBeInstanceOf(TerminalError);
    expect(err).toMatchObject({ message: "row 1 conflicts", cause: cancelled });
  });

  it("rethrows any other failure unchanged", async () => {
    ddbMock.on(TransactWriteCommand).rejects(new Error("throttled"));
    await expect(transactWrite(client, input, "conflict")).rejects.toThrow("throttled");
  });
});

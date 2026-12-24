import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { mockClient } from "aws-sdk-client-mock";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { queryAll } from "../../dao/queryAll";

const ddbMock = mockClient(DynamoDBDocumentClient);
const client = ddbMock as unknown as DynamoDBDocumentClient;
const input = { TableName: "T", KeyConditionExpression: "pk = :pk", ExpressionAttributeValues: { ":pk": "p" } };

beforeEach(() => {
  ddbMock.reset();
  vi.spyOn(console, "log").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe("queryAll", () => {
  it("follows LastEvaluatedKey until the query is drained, passing each key on", async () => {
    ddbMock
      .on(QueryCommand)
      .resolvesOnce({ Items: [{ id: 1 }], LastEvaluatedKey: { id: 1 } })
      .resolvesOnce({ LastEvaluatedKey: { id: 2 } })
      .resolvesOnce({ Items: [{ id: 3 }] });
    await expect(queryAll(client, input)).resolves.toEqual([{ id: 1 }, { id: 3 }]);
    const starts = ddbMock.commandCalls(QueryCommand).map((call) => call.args[0].input.ExclusiveStartKey);
    expect(starts).toEqual([undefined, { id: 1 }, { id: 2 }]);
    expect(ddbMock.commandCalls(QueryCommand)[0].args[0].input).toMatchObject(input);
  });

  it("stops paging once maxItems are in hand, keeping the last page whole", async () => {
    ddbMock
      .on(QueryCommand)
      .resolvesOnce({ Items: [{ id: 1 }, { id: 2 }], LastEvaluatedKey: { id: 2 } })
      .resolvesOnce({ Items: [{ id: 3 }] });
    await expect(queryAll(client, input, 2)).resolves.toEqual([{ id: 1 }, { id: 2 }]);
    expect(ddbMock.commandCalls(QueryCommand)).toHaveLength(1);
  });
});

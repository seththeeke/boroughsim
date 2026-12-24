import { QueryCommand, type DynamoDBDocumentClient, type QueryCommandInput } from "@aws-sdk/lib-dynamodb";
import { logInfo } from "../logger";

/**
 * Runs one query to the end, following `LastEvaluatedKey` page by page.
 * With `maxItems`, it stops paging once that many items are in hand; the
 * last page is kept whole, so the result can run slightly over the cap.
 *
 * @param input - The query, without `ExclusiveStartKey` (this owns paging).
 * @param maxItems - Stop paging once at least this many items are read.
 * @returns Every item read, unparsed, in query order.
 */
export async function queryAll(
  client: DynamoDBDocumentClient,
  input: Omit<QueryCommandInput, "ExclusiveStartKey">,
  maxItems: number = Number.POSITIVE_INFINITY
): Promise<Record<string, unknown>[]> {
  const items: Record<string, unknown>[] = [];
  let startKey: Record<string, unknown> | undefined;
  let pages = 0;
  do {
    const result = await client.send(new QueryCommand({ ...input, ExclusiveStartKey: startKey }));
    items.push(...(result.Items ?? []));
    startKey = result.LastEvaluatedKey;
    pages += 1;
  } while (startKey && items.length < maxItems);
  logInfo("queryAll", { table: input.TableName, pages, items: items.length, truncated: startKey !== undefined });
  return items;
}

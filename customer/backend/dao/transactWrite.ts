import { TransactionCanceledException } from "@aws-sdk/client-dynamodb";
import { TransactWriteCommand, type DynamoDBDocumentClient, type TransactWriteCommandInput } from "@aws-sdk/lib-dynamodb";
import { TerminalError } from "../models/errors";

/**
 * Sends one transaction. A cancelled transaction (a failed condition, or a
 * conflict with a concurrent write) becomes a {@link TerminalError}, the
 * same contract `Dao.putItem` gives a failed conditional put.
 *
 * @param conflictMessage - The `TerminalError`'s message, naming what conflicted.
 * @throws {@link TerminalError} when DynamoDB cancels the transaction.
 */
export async function transactWrite(client: DynamoDBDocumentClient, input: TransactWriteCommandInput, conflictMessage: string): Promise<void> {
  try {
    await client.send(new TransactWriteCommand(input));
  } catch (err) {
    if (err instanceof TransactionCanceledException) throw new TerminalError(conflictMessage, err);
    throw err;
  }
}

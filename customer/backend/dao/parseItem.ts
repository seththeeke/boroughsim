import type { z, ZodTypeAny } from "zod";
import { ValidationError } from "../models/errors";

/**
 * The one zod parse every customer DAO runs on what it reads and writes.
 *
 * @param schema - The schema the item must match.
 * @param item - The raw item, from DynamoDB or about to be written to it.
 * @param tableName - Named in the error message.
 * @throws {@link ValidationError} if `item` doesn't match `schema`.
 */
export function parseItem<S extends ZodTypeAny>(schema: S, item: unknown, tableName: string): z.output<S> {
  const parsed = schema.safeParse(item);
  if (!parsed.success) {
    throw new ValidationError(`Failed to validate item against schema for table ${tableName}`, parsed.error.issues);
  }
  return parsed.data;
}

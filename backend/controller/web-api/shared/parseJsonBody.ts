import type { APIGatewayProxyStructuredResultV2 } from "aws-lambda";
import type { ZodType, ZodTypeDef } from "zod";
import { logError } from "../../../logger";
import { jsonResponse } from "./jsonResponse";

/** The validated body, or the 400 the controller should return as-is. */
export type ParsedJsonBody<T> = { ok: true; data: T } | { ok: false; response: APIGatewayProxyStructuredResultV2 };

export interface ParseJsonBodyOptions {
  /** The schema-failure 400's message; defaults to `Malformed request body`. */
  invalidMessage?: string;
  /** Called with the JSON-parsed body before validation, e.g. to log a redacted request. */
  onParsed?: (raw: unknown) => void;
}

/**
 * Parses a web-api request body: empty is `{}`, bad JSON is a 400, and a
 * body failing `schema` is a 400 carrying zod's `issues` on every route,
 * so clients always see what was wrong (#281).
 *
 * @param name The controller's log prefix, e.g. `AddCapacityController`.
 */
export function parseJsonBody<T>(
  name: string,
  body: string | null | undefined,
  schema: ZodType<T, ZodTypeDef, unknown>,
  options: ParseJsonBodyOptions = {},
): ParsedJsonBody<T> {
  let raw: unknown = {};
  if (body) {
    try {
      raw = JSON.parse(body);
    } catch {
      logError(`${name}BodyParseFailed`, {});
      return { ok: false, response: jsonResponse(400, { message: "Malformed JSON body" }) };
    }
  }
  options.onParsed?.(raw);
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    logError(`${name}BodyValidationFailed`, { issues: parsed.error.issues });
    return { ok: false, response: jsonResponse(400, { message: options.invalidMessage ?? "Malformed request body", issues: parsed.error.issues }) };
  }
  return { ok: true, data: parsed.data };
}

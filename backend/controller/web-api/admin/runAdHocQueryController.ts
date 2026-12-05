import type { APIGatewayProxyStructuredResultV2 } from "aws-lambda";
import { logError, logInfo } from "../../../logger";
import { ApiGatewayHttpEventSchema } from "../../../models/apiGatewayHttpEvent";
import { AdHocQueryRequestSchema } from "../../../models/adHocQueryRequest";
import { runAdHocQuery } from "../../../service/analytics/adHocQueryService";
import { isAgentCaller } from "./isAgentCaller";
import { requireAdminUser } from "./requireAdminUser";
import { jsonResponse } from "../shared/jsonResponse";
import { errorResponse } from "../shared/errorResponse";
import { parseJsonBody } from "../shared/parseJsonBody";

/**
 * `POST /admin/warehouse/query` (`7-data-warehousing.md` §12a, Leg 7) —
 * admin-authorized ad-hoc SQL console. Rejects a non-read-only statement
 * (`ValidationError`, mapped to `400`) before ever calling Athena; a
 * timeout or Athena-side failure maps to `500` with the underlying
 * message surfaced so the admin can see what went wrong. The CPO agent
 * may call it too (docs/17-executive-team.md §17.11); an agent isn't
 * resolved to a User row.
 */
export const runAdHocQueryController = async (event: unknown): Promise<APIGatewayProxyStructuredResultV2> => {
  logInfo("RunAdHocQueryControllerInvoked", { event });

  const parsedEvent = ApiGatewayHttpEventSchema.safeParse(event);
  if (!parsedEvent.success) {
    logError("RunAdHocQueryControllerValidationFailed", { issues: parsedEvent.error.issues });
    return jsonResponse(400, { message: "Malformed request" });
  }

  const parsedBody = parseJsonBody("RunAdHocQueryController", parsedEvent.data.body, AdHocQueryRequestSchema);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    if (!isAgentCaller(parsedEvent.data)) await requireAdminUser(parsedEvent.data);
    const result = await runAdHocQuery(parsedBody.data.sql);
    logInfo("RunAdHocQueryControllerCompleted", { rowCount: result.row_count, truncated: result.truncated });
    return jsonResponse(200, result);
  } catch (err) {
    logError("RunAdHocQueryControllerFailed", { error: err instanceof Error ? err.message : err });
    return errorResponse(err, err instanceof Error ? err.message : "Failed to run query");
  }
};

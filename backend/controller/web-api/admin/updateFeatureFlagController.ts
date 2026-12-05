import type { APIGatewayProxyStructuredResultV2 } from "aws-lambda";
import { logError, logInfo } from "../../../logger";
import { ApiGatewayHttpEventSchema } from "../../../models/apiGatewayHttpEvent";
import { TerminalError } from "../../../models/errors";
import { FlagKeyParamsSchema, UpdateFeatureFlagRequestSchema } from "../../../models/featureFlag";
import { updateFeatureFlag } from "../../../service/featureFlag/featureFlagService";
import { isAgentCaller } from "./isAgentCaller";
import { requireAdminUser } from "./requireAdminUser";
import { jsonResponse } from "../shared/jsonResponse";
import { errorResponse } from "../shared/errorResponse";
import { parseJsonBody } from "../shared/parseJsonBody";

/**
 * `PUT /admin/feature-flags/{flag_key}` (`11-street-condition-implementation.md`
 * §4.2) — the admin, or the Software Engineer agent (docs/17-executive-team.md
 * §22.9), recorded by its email. Replaces the whole config; a stale
 * `expected_version` is a `409` so a stale tab can't erase newer edits.
 */
export const updateFeatureFlagController = async (event: unknown): Promise<APIGatewayProxyStructuredResultV2> => {
  logInfo("UpdateFeatureFlagControllerInvoked", { event });

  const parsedEvent = ApiGatewayHttpEventSchema.safeParse(event);
  if (!parsedEvent.success) {
    logError("UpdateFeatureFlagControllerValidationFailed", { issues: parsedEvent.error.issues });
    return jsonResponse(400, { message: "Malformed request" });
  }

  const parsedParams = FlagKeyParamsSchema.safeParse(parsedEvent.data.pathParameters ?? {});
  if (!parsedParams.success) {
    logError("UpdateFeatureFlagControllerParamsValidationFailed", { issues: parsedParams.error.issues });
    return jsonResponse(400, { message: "Missing or malformed flag_key path parameter" });
  }

  const parsedBody = parseJsonBody("UpdateFeatureFlagController", parsedEvent.data.body, UpdateFeatureFlagRequestSchema);
  if (!parsedBody.ok) return parsedBody.response;

  const { flag_key: flagKey } = parsedParams.data;
  try {
    const updatedBy = isAgentCaller(parsedEvent.data)
      ? (parsedEvent.data.requestContext.authorizer?.jwt.claims.email ?? "unknown")
      : (await requireAdminUser(parsedEvent.data)).user_id;
    const flag = await updateFeatureFlag(flagKey, parsedBody.data, updatedBy);
    const response = jsonResponse(200, flag);
    logInfo("UpdateFeatureFlagControllerCompleted", { response });
    return response;
  } catch (err) {
    logError("UpdateFeatureFlagControllerFailed", { flagKey, error: err instanceof Error ? err.message : err });
    /* The DAO's version-checked write surfaces a stale version as TerminalError. */
    return errorResponse(err, "Failed to update feature flag", [
      { type: TerminalError, status: 409, message: `Feature flag ${flagKey} changed since version ${parsedBody.data.expected_version} — reload and retry` },
    ]);
  }
};

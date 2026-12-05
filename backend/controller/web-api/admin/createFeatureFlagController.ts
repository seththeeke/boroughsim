import type { APIGatewayProxyStructuredResultV2 } from "aws-lambda";
import { logError, logInfo } from "../../../logger";
import { ApiGatewayHttpEventSchema } from "../../../models/apiGatewayHttpEvent";
import { TerminalError } from "../../../models/errors";
import { CreateFeatureFlagRequestSchema } from "../../../models/featureFlag";
import { createFeatureFlag } from "../../../service/featureFlag/featureFlagService";
import { isAgentCaller } from "./isAgentCaller";
import { requireAdminUser } from "./requireAdminUser";
import { jsonResponse } from "../shared/jsonResponse";
import { errorResponse } from "../shared/errorResponse";
import { parseJsonBody } from "../shared/parseJsonBody";

/**
 * `POST /admin/feature-flags` (`11-street-condition-implementation.md`
 * §4.2) — the admin, or the Software Engineer agent
 * (docs/17-executive-team.md §22.9), recorded by its email.
 */
export const createFeatureFlagController = async (event: unknown): Promise<APIGatewayProxyStructuredResultV2> => {
  logInfo("CreateFeatureFlagControllerInvoked", { event });

  const parsedEvent = ApiGatewayHttpEventSchema.safeParse(event);
  if (!parsedEvent.success) {
    logError("CreateFeatureFlagControllerValidationFailed", { issues: parsedEvent.error.issues });
    return jsonResponse(400, { message: "Malformed request" });
  }

  const parsedBody = parseJsonBody("CreateFeatureFlagController", parsedEvent.data.body, CreateFeatureFlagRequestSchema);
  if (!parsedBody.ok) return parsedBody.response;

  const flagKey = parsedBody.data.flag_key;
  try {
    const createdBy = isAgentCaller(parsedEvent.data)
      ? (parsedEvent.data.requestContext.authorizer?.jwt.claims.email ?? "unknown")
      : (await requireAdminUser(parsedEvent.data)).user_id;
    const flag = await createFeatureFlag(parsedBody.data, createdBy);
    const response = jsonResponse(201, flag);
    logInfo("CreateFeatureFlagControllerCompleted", { response });
    return response;
  } catch (err) {
    logError("CreateFeatureFlagControllerFailed", { flagKey, error: err instanceof Error ? err.message : err });
    /* The DAO's conditional create surfaces a duplicate key as TerminalError. */
    return errorResponse(err, "Failed to create feature flag", [{ type: TerminalError, status: 409, message: `Feature flag ${flagKey} already exists` }]);
  }
};

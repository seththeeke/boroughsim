import type { APIGatewayProxyStructuredResultV2 } from "aws-lambda";
import { logError, logInfo } from "../../../logger";
import { ApiGatewayHttpEventSchema } from "../../../models/apiGatewayHttpEvent";
import { AddCapacityRequestSchema } from "../../../models/capacityRequest";
import { addCapacity } from "../../../service/capacity/capacityService";
import { capacityChangeOf } from "./capacityCaller";
import { jsonResponse } from "../shared/jsonResponse";
import { errorResponse } from "../shared/errorResponse";
import { parseJsonBody } from "../shared/parseJsonBody";

/**
 * `POST /capacity` (`10-capacity-modeling-and-integration.md` §2.1) —
 * admin-authorized. Body's `name` is required (not unique — the only way
 * to identify this Operator past its id); `rate_per_hour` is optional,
 * the service defaults it when omitted.
 */
export const addCapacityController = async (event: unknown): Promise<APIGatewayProxyStructuredResultV2> => {
  logInfo("AddCapacityControllerInvoked", { event });

  const parsedEvent = ApiGatewayHttpEventSchema.safeParse(event);
  if (!parsedEvent.success) {
    logError("AddCapacityControllerValidationFailed", { issues: parsedEvent.error.issues });
    return jsonResponse(400, { message: "Malformed request" });
  }

  const parsedBody = parseJsonBody("AddCapacityController", parsedEvent.data.body, AddCapacityRequestSchema);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const change = await capacityChangeOf(parsedEvent.data, parsedBody.data.reason);
    const operator = await addCapacity(parsedBody.data.name, parsedBody.data.rate_per_hour, {}, change);
    logInfo("AddCapacityControllerCompleted", { operatorId: operator.operator_id });
    return jsonResponse(201, operator);
  } catch (err) {
    logError("AddCapacityControllerFailed", { error: err instanceof Error ? err.message : err });
    /* The COO reads these messages: a 409 names the daily cap it hit (docs/17-executive-team.md §12.3). */
    return errorResponse(err, "Failed to add capacity");
  }
};

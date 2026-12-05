import type { APIGatewayProxyStructuredResultV2 } from "aws-lambda";
import { logError, logInfo } from "../../../logger";
import { ApiGatewayHttpEventSchema } from "../../../models/apiGatewayHttpEvent";
import { RemoveCapacityBodySchema, RemoveCapacityParamsSchema } from "../../../models/capacityRequest";
import { removeCapacity } from "../../../service/capacity/capacityService";
import { capacityChangeOf } from "./capacityCaller";
import { jsonResponse } from "../shared/jsonResponse";
import { errorResponse } from "../shared/errorResponse";
import { parseJsonBody } from "../shared/parseJsonBody";

/**
 * `DELETE /capacity/{operator_id}` (`10-capacity-modeling-and-integration.md`
 * §2.1) — admin-authorized.
 */
export const removeCapacityController = async (event: unknown): Promise<APIGatewayProxyStructuredResultV2> => {
  logInfo("RemoveCapacityControllerInvoked", { event });

  const parsedEvent = ApiGatewayHttpEventSchema.safeParse(event);
  if (!parsedEvent.success) {
    logError("RemoveCapacityControllerValidationFailed", { issues: parsedEvent.error.issues });
    return jsonResponse(400, { message: "Malformed request" });
  }

  const parsedParams = RemoveCapacityParamsSchema.safeParse(parsedEvent.data.pathParameters ?? {});
  if (!parsedParams.success) {
    logError("RemoveCapacityControllerParamsValidationFailed", { issues: parsedParams.error.issues });
    return jsonResponse(400, { message: "Missing or malformed operator_id path parameter" });
  }

  const parsedBody = parseJsonBody("RemoveCapacityController", parsedEvent.data.body, RemoveCapacityBodySchema);
  if (!parsedBody.ok) return parsedBody.response;

  try {
    const change = await capacityChangeOf(parsedEvent.data, parsedBody.data.reason);
    const operator = await removeCapacity(parsedParams.data.operator_id, {}, change);
    logInfo("RemoveCapacityControllerCompleted", { operatorId: operator.operator_id });
    return jsonResponse(200, operator);
  } catch (err) {
    logError("RemoveCapacityControllerFailed", {
      operatorId: parsedParams.data.operator_id,
      error: err instanceof Error ? err.message : err,
    });
    return errorResponse(err, "Failed to remove capacity");
  }
};

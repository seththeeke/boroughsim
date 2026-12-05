import { afterEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { parseJsonBody } from "../../../../controller/web-api/shared/parseJsonBody";

const Schema = z.object({ name: z.string().min(1), count: z.number().int().default(1) });

function failure(result: ReturnType<typeof parseJsonBody>): { statusCode: number | undefined; body: Record<string, unknown> } {
  if (result.ok) throw new Error("expected a failure");
  return { statusCode: result.response.statusCode, body: JSON.parse(result.response.body as string) as Record<string, unknown> };
}

describe("parseJsonBody", () => {
  afterEach(() => vi.restoreAllMocks());

  it("returns the schema's output for a valid body", () => {
    expect(parseJsonBody("TestController", JSON.stringify({ name: "a" }), Schema)).toEqual({ ok: true, data: { name: "a", count: 1 } });
  });

  it.each([undefined, null, ""])("treats a %o body as {} and validates that", (body) => {
    const optional = z.object({ reason: z.string().optional() });
    expect(parseJsonBody("TestController", body, optional)).toEqual({ ok: true, data: {} });
  });

  it("answers bad JSON 400 Malformed JSON body and logs BodyParseFailed", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const result = failure(parseJsonBody("TestController", "{not json", Schema));
    expect(result).toEqual({ statusCode: 400, body: { message: "Malformed JSON body" } });
    expect(error.mock.calls[0]?.[0]).toContain("TestControllerBodyParseFailed");
  });

  it("answers a schema failure 400 with zod's issues and logs BodyValidationFailed", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const result = failure(parseJsonBody("TestController", JSON.stringify({ name: "" }), Schema));
    expect(result.statusCode).toBe(400);
    expect(result.body.message).toBe("Malformed request body");
    expect(result.body.issues).toEqual([expect.objectContaining({ path: ["name"] })]);
    expect(error.mock.calls[0]?.[0]).toContain("TestControllerBodyValidationFailed");
  });

  it("uses the route's invalidMessage when given", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const result = failure(parseJsonBody("TestController", "{}", Schema, { invalidMessage: "Invalid thing" }));
    expect(result.body.message).toBe("Invalid thing");
    expect(result.body.issues).toBeDefined();
  });

  it("hands the parsed body to onParsed before validating, and not when the JSON is bad", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const onParsed = vi.fn();
    parseJsonBody("TestController", JSON.stringify({ name: "" }), Schema, { onParsed });
    expect(onParsed).toHaveBeenCalledWith({ name: "" });
    onParsed.mockClear();
    parseJsonBody("TestController", "{not json", Schema, { onParsed });
    expect(onParsed).not.toHaveBeenCalled();
  });
});

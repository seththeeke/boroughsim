import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { IdTokenProvider } from "../../../service/agentAuth/idTokenProvider";
import { agentApiCall, type AgentApiRequest } from "../../../service/agentClient/agentApiCall";

let fetchMock: ReturnType<typeof vi.fn>;
let logSpy: ReturnType<typeof vi.spyOn>;
let warnSpy: ReturnType<typeof vi.spyOn>;
const tokens = { token: async () => "id-token" } as unknown as IdTokenProvider;

const request = (overrides: Partial<AgentApiRequest> = {}): AgentApiRequest => ({
  fetch: fetchMock as unknown as typeof fetch,
  caller: "TestClient",
  baseUrl: "https://api.example.com",
  method: "POST",
  path: "/things",
  ...overrides,
});

const init = (i = 0): RequestInit => (fetchMock.mock.calls[i] as [string, RequestInit])[1];

beforeEach(() => {
  fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 }));
  logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("agentApiCall", () => {
  it("sends a JSON body with the ID token and parses a JSON response", async () => {
    expect(await agentApiCall(request({ body: { a: 1 }, tokens }))).toEqual({ status: 200, body: { ok: true } });
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.example.com/things");
    expect(init().method).toBe("POST");
    expect(init().headers).toEqual({ "Content-Type": "application/json", Authorization: "Bearer id-token" });
    expect(init().body).toBe(JSON.stringify({ a: 1 }));
  });

  it("sends no Authorization or body when neither is given", async () => {
    await agentApiCall(request({ method: "GET" }));
    expect(init().headers).toEqual({ "Content-Type": "application/json" });
    expect(init()).not.toHaveProperty("body");
  });

  it("returns null for an empty body and the raw text for a non-JSON one", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 })).mockResolvedValueOnce(new Response("<html>502</html>", { status: 502 }));
    expect(await agentApiCall(request())).toEqual({ status: 204, body: null });
    expect(await agentApiCall(request())).toEqual({ status: 502, body: "<html>502</html>" });
    expect(String(warnSpy.mock.calls[0][0])).toContain("TestClient.nonJsonBody");
  });

  it("logs under the caller's name with its extra context", async () => {
    await agentApiCall(request({ logContext: { environment: "PROD" } }));
    const line = JSON.parse(String(logSpy.mock.calls[0][0]));
    expect(line).toMatchObject({ environment: "PROD", method: "POST", path: "/things", attempt: 0 });
    expect(JSON.stringify(line)).toContain("TestClient.call");
  });

  it("never retries by default: a 5xx comes back and a network error throws", async () => {
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 503 }));
    expect((await agentApiCall(request())).status).toBe(503);
    fetchMock.mockRejectedValueOnce(new Error("reset"));
    await expect(agentApiCall(request())).rejects.toThrow("reset");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("retries a 5xx or a network error up to `retries` times, then returns the last status", async () => {
    fetchMock.mockResolvedValueOnce(new Response("{}", { status: 503 })).mockRejectedValueOnce("offline").mockResolvedValueOnce(new Response('{"id":"1"}', { status: 201 }));
    expect(await agentApiCall(request({ retries: 2 }))).toEqual({ status: 201, body: { id: "1" } });
    fetchMock.mockReset();
    fetchMock.mockImplementation(async () => new Response("{}", { status: 500 }));
    expect((await agentApiCall(request({ retries: 1 }))).status).toBe(500);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});

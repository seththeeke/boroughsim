import { logInfo, logWarn } from "../../logger";
import type { IdTokenProvider } from "../agentAuth/idTokenProvider";

/* What every agent client call returns: the HTTP status and the parsed body. */
export interface AgentCallResult {
  status: number;
  body: unknown;
}

export interface AgentApiRequest {
  fetch: typeof fetch;
  /* The client's name, the prefix of its log events (e.g. `TeamChatClient` logs `TeamChatClient.call`). */
  caller: string;
  baseUrl: string;
  method: string;
  path: string;
  body?: unknown;
  /* Sends `Authorization: Bearer <ID token>` when set. */
  tokens?: IdTokenProvider;
  /* How many times a network error or 5xx is retried; 0 (the default) never retries. */
  retries?: number;
  /* Extra fields for the `.call` log line, e.g. the engineering client's environment. */
  logContext?: Record<string, unknown>;
}

/** The body as JSON, null when empty, or the raw text when it isn't JSON (e.g. an HTML 502 from CloudFront). */
function parseBody(caller: string, status: number, text: string): unknown {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    logWarn(`${caller}.nonJsonBody`, { status, length: text.length });
    return text;
  }
}

/**
 * The one HTTP call every agent client makes (docs/17-executive-team.md
 * §10.7): JSON body, optional ID token, optional retries. A non-JSON body
 * never throws, so the agent still sees the real HTTP status.
 */
export async function agentApiCall(request: AgentApiRequest): Promise<AgentCallResult> {
  const { caller, method, path } = request;
  const retries = request.retries ?? 0;
  for (let attempt = 0; ; attempt++) {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (request.tokens) headers.Authorization = `Bearer ${await request.tokens.token()}`;
      logInfo(`${caller}.call`, { ...request.logContext, method, path, attempt });
      const response = await request.fetch(`${request.baseUrl}${path}`, {
        method,
        headers,
        ...(request.body === undefined ? {} : { body: JSON.stringify(request.body) }),
      });
      if (response.status >= 500 && attempt < retries) {
        logWarn(`${caller}.retry`, { method, path, status: response.status, attempt });
        continue;
      }
      return { status: response.status, body: parseBody(caller, response.status, await response.text()) };
    } catch (err) {
      if (attempt >= retries) throw err;
      logWarn(`${caller}.retry`, { method, path, error: err instanceof Error ? err.message : String(err), attempt });
    }
  }
}

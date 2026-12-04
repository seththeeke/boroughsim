import { describe, expect, it, vi } from "vitest";
import { BoroughSimEngineeringClient } from "../../../service/engineeringClient/boroughSimEngineeringClient";
import { BoroughSimOpsClient } from "../../../service/opsClient/boroughSimOpsClient";
import { BoroughSimProductClient } from "../../../service/productClient/boroughSimProductClient";
import { TeamChatClient } from "../../../service/teamChatClient/teamChatClient";

const NOW = new Date("2026-11-01T10:00:00.000Z");
const FRESH = `h.${Buffer.from(JSON.stringify({ exp: NOW.getTime() / 1000 + 3600 })).toString("base64url")}.s`;
const AGENT = { BOROUGH_SIM_API_URL: "https://api.example.com", AGENT_ID_TOKEN: FRESH, AGENT_REFRESH_TOKEN: "r", AGENT_CLIENT_ID: "c", AGENT_REGION: "us-east-1" };
const CHAT = { TEAM_CHAT_API_URL: "https://chat.example.com", TEAM_CHAT_ID_TOKEN: FRESH, TEAM_CHAT_REFRESH_TOKEN: "r", TEAM_CHAT_CLIENT_ID: "c", TEAM_CHAT_REGION: "us-east-1", TEAM_CHAT_POST_WORDS: 75 };
const HTML = "<html><body>502 Bad Gateway</body></html>";
const deps = () => ({ fetch: (async () => new Response(HTML, { status: 502 })) as unknown as typeof fetch, now: () => NOW });

vi.spyOn(console, "log").mockImplementation(() => {});
vi.spyOn(console, "warn").mockImplementation(() => {});

/* Every agent client goes through agentApiCall, so none throws on an HTML error page (#280). */
describe("each agent client returns an HTML 502 as its status, not a SyntaxError", () => {
  it("ops", async () => expect(await new BoroughSimOpsClient(AGENT, deps()).getCapacitySnapshot()).toEqual({ status: 502, body: HTML }));
  it("product", async () => expect(await new BoroughSimProductClient(AGENT, deps()).listContacts({})).toEqual({ status: 502, body: HTML }));
  it("engineering", async () => expect(await new BoroughSimEngineeringClient(AGENT, deps()).getFlag("PROD", "X")).toEqual({ status: 502, body: HTML }));
  it("teamChat", async () => expect(await new TeamChatClient(CHAT, deps()).listChannels()).toEqual({ status: 502, body: HTML }));
});

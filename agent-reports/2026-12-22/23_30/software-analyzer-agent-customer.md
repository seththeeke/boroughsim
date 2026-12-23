---
package: customer
score: 57
previous: 58
---
# customer · 57/100

| Audit | Score |
|---|---|
| Complexity | 16/20 |
| Pattern sprawl | 7/15 |
| Consistency | 11/15 |
| Divergence and duplication | 6/15 |
| Code smells | 7/15 |
| AI-friendliness | 10/20 |

**Verdict:** Small and well tested, and lint and typecheck are clean, but it does common jobs several ways at once. Three DAOs use three shapes, AWS clients are built four ways, and the Bedrock wrapper exists twice. Last audit's tickets mostly hold; the leads I left unfiled last time are all still here.

## Findings
1. **DAOs built three ways** (Consistency, Duplication, Sprawl): only `WebhookCustomerFacingOrderDao` extends `Dao`. The paging loop appears 3 times (`residentIdeaDao.ts:102-114, 124-136, 190-204`) and `parse` 3 times (`dao.ts:74`, `residentDao.ts:131`, `residentIdeaDao.ts:279`). Conditional failures become `TerminalError` in 2 of 6 writes; `recordIdea`, `createResident` and `addVersion` let raw SDK errors escape. Every new query has to pick a style, and error handling isn't uniform. [#326](https://github.com/seththeeke/nyc-311/issues/326)
2. **`runIdeaActions` hard to follow** (Complexity, AI): `ideaActionService.ts:150-270`, 120 lines and four locals changed by closures. The turn budget is checked twice (`213`, `219`). Unusable turns are kept only in memory, so a redelivery restarts that count. [#327](https://github.com/seththeeke/nyc-311/issues/327)
3. **Read API caches errors** (Smells): `residentApiController.ts:9,50,62-64` sends `public, max-age=30` on 400, 404 and 500. `parseLimit` (`19`) rejects `limit` on routes that don't page. A brief failure stays in caches for 30 seconds. [#328](https://github.com/seththeeke/nyc-311/issues/328)
4. **Bedrock and AWS clients** (Duplication, Sprawl): `getBedrockClient` is copied word for word (`bedrockIdeaGenerator.ts:74`, `bedrockActionModel.ts:31`). Converse parsing exists twice and has drifted. SSM and SQS clients are built two more ways. Evidence added to [#239](https://github.com/seththeeke/nyc-311/issues/239).
5. **`ByOrder` index written, never read** (Smells): `ideaGenerationService.ts:90` writes `by_order_pk`, and `cdk/customer/ResidentIdeasTable.ts:22` declares the index, but nothing queries it. Tests work around it (`residentFixtures.ts:52-54`).
6. **Tool lists kept in three places** (AI): the prompt lists tools from `ACTION_BUCKET_TOOLS` (`actionPrompt.ts:39`), but only `ACTION_TOOLS` recipes are offered (`actionTools.ts:232`, `ideaActionService.ts:68-71`). Granting a `WEBSITE` bucket would describe a tool to the model that it can never call.
7. **Shared helpers in the wrong folders** (AI, Consistency): `newPickKey` lives in `service/idea/ulid.ts` but the webhook service uses it, and `service/idea/` imports `humanStatus` from `service/action/`. `controller/action` and `service/action` are missing from CLAUDE.md §5.4. Controllers log responses differently (`receiveWebhookController` logs the full response; `residentApiController:56` logs only the status code).
8. **Misused sentinel and casts** (Smells): `NO_ORDER = "NONE"` is reused as the "no feature request" value (`bedrockIdeaGenerator.ts:6,60,107`). There are three `as never` casts (`ideaActionService.ts:103,113`, `bedrockActionModel.ts:42`).

## Since last time
Down 1 (58 → 57). Fixes from #239–241 hold: DAOs come from `get<X>Dao`, tool specs are checked against their parsers (`toolSpecContract.test.ts`), and statuses are typed and humanised in one place. Sprawl fell 2 because I counted conditional-failure handling in the DAOs as its own job this time. Duplication rose 1 because the status humaniser is no longer copied. Nothing else moved.

---
package: backend
score: 50
previous: 55
---
# backend · 50/100

| Audit | Score |
|---|---|
| Complexity | 14/20 |
| Pattern sprawl | 5/15 |
| Consistency | 9/15 |
| Divergence and duplication | 3/15 |
| Code smells | 9/15 |
| AI-friendliness | 10/20 |

**Verdict:** Last audit's three fixes held, and lint and typecheck are clean. But each fix stopped at the file it was filed against: OperatorDao, the teamChat bundle and the agent clients still carry their own copies. New code keeps arriving as copies.

## Findings
1. **Agent HTTP clients copied** (Duplication): `call()` exists 4 times (`opsClient:30`, `productClient:52`, `engineeringClient:59`, `teamChatClient:57`) and the `{status, body}` type 5 times. Only TeamChat retries; none survives a non-JSON body. [#280](https://github.com/seththeeke/nyc-311/issues/280)
2. **Request parsing three ways** (Pattern sprawl): 35 controllers parse the event by hand and 11 parse the JSON body by hand. Only 4 of the 10 body-validation 400s return `issues`. `teamChat/teamChatRequest.ts:33` already has the helper, plus its own error table. [#281](https://github.com/seththeeke/nyc-311/issues/281)
3. **Athena loop copied** (Duplication): `adHocQueryService.ts:84-137` and `warehouseJobRunnerService.ts:102-147` have drifted on truncation, stats and row shape. The job runner reads one page with nothing checking the limit. [#282](https://github.com/seththeeke/nyc-311/issues/282)
4. **OperatorDao missed the #174 fix** (Duplication): it writes the event envelope by hand 7 times (`operatorDao.ts:54-274`). The validators are copied in both subclasses because the base's validator is private. Evidence added to [#174](https://github.com/seththeeke/nyc-311/issues/174).
5. **Dependency wiring and backoff three ways each** (Pattern sprawl):
   - Clients: inline `??` defaults, a `resolve(deps)` object (`warehouseRebuildService.ts:110`), constructor defaults (`webhookSecretStore.ts:11`), and no injection at all (`orderExecutionStarter.ts:35`).
   - Backoff: `dao.ts:133`, `warehouseRebuildService.ts:181`, `teamChatClient.ts:59`.
   - Env: raw `process.env` in 3 services instead of `requireEnv`.
6. **Dead CASE path and comments that lie** (Code smells):
   - `caseService.ts` is a stub with no caller, but `orderEvaluationService.ts:196-204` still branches to it.
   - The idempotency check at `:163` relies on a `case_id` that is never stamped (`orderDao.ts:186`).
   - `dao.ts:7` and `orderDao.ts:337` cite a nonexistent `listOrders`.
7. **Long, coupled functions** (Complexity):
   - `dispatchOneOrder` (`orderSchedulingService.ts:97-250`) is 150 lines with 11 dependencies.
   - `pollNyc311` is 110 lines.
   - `TeamChatDao.createMessage` maps errors by their position in the transaction (`teamChatDao.ts:204-207`), so reordering the items silently changes which error is thrown.
8. **Relevance rules kept in sync by hand** (AI-friendliness): `warehouseRebuildService.ts:61,68` repeats the fan-out checks in `nyc311RequestService.ts:297` and `locationEventService.ts:24`.

## Since last time
55 → 50. The fixes for #172, #173 and #174 hold: one DAO factory each, and a shared `errorResponse`. Duplication still fell 2 points: the fixes were scoped to single files, and new copies arrived (the engineering client, the second Athena loop). Pattern sprawl fell 3 points: the error-mapping sprawl is gone, but I now also count request parsing, dependency wiring and backoff, which I didn't score last time. Part of the drop is my judgment, not new code.

_Tool note: `gh issue list --search` and `--label` returned nothing, even for issues I know exist, so I checked for duplicates against the unfiltered list of the last 100 issues. The repo now redirects to `seththeeke/boroughsim`._

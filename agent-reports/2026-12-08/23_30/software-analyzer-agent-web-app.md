---
package: web-app
score: 57
previous: 55
---
# web-app · 57/100

| Audit | Score |
|---|---|
| Complexity | 18/20 |
| Pattern sprawl | 4/15 |
| Consistency | 7/15 |
| Divergence and duplication | 5/15 |
| Code smells | 11/15 |
| AI-friendliness | 12/20 |

**Verdict:** The files are small, lint is clean and last month's fixes hold. Routes now come from one table, there is one `authorizedFetch`, and config is zod-checked. The weakness is everything between the files: recurring jobs (error messages, mutations, dates, page frames) are each done several ways, and new code copies whichever version it finds first.

## Findings
1. **Page frame hand-copied into 12 pages** (Duplication): the aurora block appears in 12 `components/pages/*` files (e.g. `AdminPage.tsx:52`, `LambdaMonitoringPage.tsx:20`). The back link and gradient `<h1>` are in 10 pages, with 3 drifted variants (`PipelineMonitoringPage.tsx:28`). A change to the frame means editing up to 13 files. [#300](https://github.com/seththeeke/boroughsim/issues/300)
2. **Mutation errors surfaced 3 ways, one silently** (Sprawl / Smells): 11 `mutateAsync` + empty `catch {}` sites, local `useState` in `FeatureFlagEditor.tsx:37` and a dropped error in `AdminWarehousePage.tsx:65`. That page also passes 14 mutation props to its children (`:148-178`). [#301](https://github.com/seththeeke/boroughsim/issues/301)
3. **Timestamps formatted 3 ways in 3 time zones** (Sprawl): `formatAbsoluteDateTime` exists in 3 identical files plus `PollerMetricsTable.tsx:9`; 6 calls take the browser's defaults (`CapacityRosterTable.tsx:51` and others); `contactFormat.ts:25` uses NYC time and `teamFormat.ts:10` uses UTC. [#302](https://github.com/seththeeke/boroughsim/issues/302)
4. **API error bodies still read 3 ways** (Sprawl): `capacityService.ts:36` ignores the body, the warehouse services pass on the bare server message through a helper copied twice (`warehouseJobDefinitionService.ts:29`, `warehouseJobRunResultsService.ts:16`), and `featureFlagService.ts:25` adds a prefix. `getJson` is copied in 2 services. The comment at `http.ts:5-9` claims every admin service uses the shared reader; `capacityService` doesn't. Evidence added to [#204](https://github.com/seththeeke/boroughsim/issues/204).
5. **Result table and column schema duplicated** (Duplication): `GenericResultTable.tsx` and `QueryResultTable.tsx` differ by 6 lines; `JobResultColumnSchema` matches `AdHocQueryResultColumnSchema`.
6. **Two `useInView` hooks** (AI-friendliness): `team/useInView.ts:15` returns `{inView, seen}` and `marketing/useInView.ts:7` returns `boolean`. An auto-import can pick the wrong one.
7. **Inconsistent sibling shapes** (Consistency): query keys are exported constants in most hooks but inline arrays in `useTeamChat`, `useResidentIdeas` and `useFeatureTreatment`. Page models use `next_cursor` (contact, chat) in some places and `nextCursor` (residents) in others. Union values are lowercase in `AdminWarehouseView`, `StageLayout` and `StatusCategory`, against CLAUDE.md §6.
8. **Lists keyed by bare strings and synced by hand** (AI-friendliness): `MENTION_HANDLES` (`chatChannels.ts:13`) mirrors `TEAM_ROSTER` with no test that checks they agree. `models/` means zod schemas in `src/models` but 3-D builders in `components/team/models`.

## Since last time
Up 2 from 55. #203 to #205 are fixed and holding, which recovered Smells (+2, the config cast is gone). Sprawl and Duplication score the same: the authorizedFetch copies are gone, but formatter and page-frame copies take their place. The other audits are unchanged.

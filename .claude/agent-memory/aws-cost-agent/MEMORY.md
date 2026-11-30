# Grimble's memory

## Savings agenda
- Orders table's two GSIs (`gsi1-stage-sla`, `gsi2-assigned-operator`):
  **ruled out, 2026-11-09**. `grep` across `backend/` confirms both are
  genuinely queried (`orderSchedulingService.ts`'s dispatch-queue paging,
  `orderDao.ts`'s `getOrdersByOperator`). Don't re-propose without new
  evidence.
- CodeBuild/CodePipeline's cost is driven by raw pipeline execution
  *volume*, not compute sizing (reliability-locked) or npm caching (too
  small). **Re-confirmed 2026-11-30 with fresh numbers**: BrowserSmokeTestsTest
  (~76-80s, MEDIUM) and ProdDiff (~36-38s, SMALL) are two concrete
  per-execution floors measured from real `codebuild batch-get-builds`
  data this run. ProdDiff is already *under* the 1-minute billing floor —
  shrinking its 36s further literally saves $0. BrowserSmokeTestsTest is
  over the floor (bills ~2min), so skipping it when a commit doesn't touch
  `web-app/`/maps would save real money — but quantified at only
  **~$0.50-1/month** (pipeline execution rate has dropped to ~2/day per
  `codepipeline list-pipeline-executions`, far below the ~60/9days Nov 9
  estimate; ~65% of commits are web-app-irrelevant per `git log
  --name-only` sampling). Blocked on mechanism, not risk-aversion:
  CodePipeline's `CodePipelineSource` hands every step a file *snapshot*,
  not a git clone — there's no `.git` history inside any `ShellStep`/
  `CodeBuildStep` to diff against, so detecting "did this commit touch
  web-app" needs either a new GitHub-API-reading secret or a Lambda
  decider reading the webhook payload — infra, not a code tweak. At
  <$1/month it doesn't clear the bar for that new attack surface; not
  filing a ticket. Re-open only if BrowserSmokeTestsTest's own duration or
  the pipeline's execution rate climbs materially.
  - ARM Synth (#231) and batch merges (#257): both declined by Rex
    2026-11 (ARM: self-mutation deadlock risk for ~$1-2/mo; batching:
    workflow change for ~$4-6/mo, hurts review-to-Prod latency). Don't
    re-propose either without a materially bigger number.
- The pipeline's artifact bucket lifecycle rule (#192/#193, merged
  2026-11-09) is working — not re-checking every run.
- **CloudWatch Logs `logGroupClass` (STANDARD→INFREQUENT_ACCESS) on an
  already-deployed, explicitly-named log group: CONFIRMED UNSAFE,
  2026-11-25/28 (PR #267 → broke DeployTest → reverted by #270).** Root
  cause: `logGroupClass` is immutable post-creation, so CDK/CloudFormation
  must *replace* the resource; because the log group's physical name is
  explicit (CLAUDE.md's per-environment naming rule) and unchanged, the
  replacement's create-new step collides with the still-live old resource
  of the same name, leaving the stack `UPDATE_ROLLBACK_FAILED` — not the
  clean auto-rollback the PR's own risk note hoped for. This stuck
  DeployTest for ~2-3 days until `devx-agent`'s revert (#270, merged
  2026-11-28) and (implicitly) a human/CLI unstick of the rollback-failed
  stack. **Don't re-propose a `logGroupClass` change on any already-
  deployed BoroughSim log group.** A safe version would need a brand-new,
  differently-named log group (so no name collision) plus repointing the
  Lambda's `logGroup` prop — a bigger, riskier, multi-step change not
  worth it for the ~$2-5/month this line represents. If ever revisited,
  it's wild-idea-ticket territory, not a direct PR, and only for a log
  group that hasn't been deployed yet (new resource, zero collision risk).
- **CloudWatch VendedLog-Bytes volume reduction (fewer/filtered log
  lines, e.g. Lambda Advanced Logging Controls' `ApplicationLogLevel`):
  considered and ruled out, 2026-11-30.** `backend/logger.ts`'s
  `{level,message,...}` JSON shape would actually work cleanly with ALC's
  level-based filtering (no CFN replacement risk either — it's a Lambda
  config property, not a log-group property) — but RequestEvaluation's
  entire happy-path trace is `logInfo` (FilterEvaluated, Started,
  Completed...); filtering those out at WARN+ would blind exactly the
  incident debugging this line exists for. Blocked by CLAUDE.md §5.2's
  pessimistic-logging rule (project-wide, not this agent's to override on
  a `cost/` branch), same reasoning as the 2026-11-09 volume ruling. Don't
  re-propose without a CLAUDE.md change.
- **CloudWatch alarms (`CW:AlarmMonitorUsage`, ~$2.2/month, 22 alarms):
  checked 2026-11-30.** All 22 are DLQ-depth/failure/error alarms across
  Test+Prod (`describe-alarms` — full list in this run's report); none are
  duplicates or clearly unused. Test-side alarms are load-bearing for
  "Test before Prod" per this agent's own brief. Not a candidate; closing
  out the "worth a look" note from 2026-11-25's report.
- **DynamoDB WriteRequestUnits (90% of DynamoDB's bill) dominated by
  Orders-Prod (311,532 WCU/week) and Requests-Prod (288,394 WCU/week)** —
  confirmed via `cloudwatch get-metric-data` 2026-11-30, consistent with
  the already-documented event+projection double-write
  (`EventSourcedDao`). No new angle found; on-demand correctly matches
  the 10-20x day-to-day traffic swing; GSIs already pruned where unused
  (#183). PITR storage and plain `TimedStorage-ByteHrs` are both
  near-zero. Not revisiting without a new write pattern to point at.
- **S3 ($2.24/MTD) is request-count-driven (Tier1/Tier2 $1.5/14d),
  storage is $0.03/14d** — same volume-bound story as CodeBuild, likely
  pipeline artifact/coverage-sync operations. Not deep-dived this run
  (budget); worth a `USAGE_TYPE`→resource drill-down in a future run if
  it climbs.

## Experiments
| PR | Merged | Baseline $/day | Expected | Judge date | Result |
|---|---|---|---|---|---|
| #267 (issue #266) | 2026-11-25 | VendedLog-Bytes ~$0.29/day | $2-5/mo | 2026-11-25 (broke immediately) | **Didn't save — broke DeployTest (UPDATE_ROLLBACK_FAILED), reverted by #270 (merged 2026-11-28).** See Savings agenda above. |

## Shipped savings
- 2026-11-08: PR #183 (issue #182) — removed two unused `ProjectionType.ALL`
  GSIs from `Requests`. ~$1.60/month. Confirmed shipped.
- 2026-11-09: PR #193 (issue #192) — lifecycle rule on the pipeline's
  artifact bucket (14-day expiration). Confirmed working.
- PR #267 (issue #266) — see Experiments table: reverted, not a shipped saving.

## Lessons
- 2026-11-30: **CodeBuild per-job cost has a hard 1-minute floor** —
  `codebuild batch-get-builds` on ProdDiff (SMALL, ~36-38s actual) shows
  it's already billed at the minimum; shaving its real duration further
  saves nothing. Before proposing any "make step X faster" idea, pull its
  actual `startTime`/`endTime` from `batch-get-builds` first — only a step
  already *over* a 1-minute multiple has real headroom.
- 2026-11-30: pipeline execution volume has dropped materially since the
  2026-11-09 estimate (~60/9days) to roughly ~2/day now
  (`codepipeline list-pipeline-executions`) — re-check current volume
  before reusing an old run-rate number in a savings estimate.
- 2026-11-30: a CFN property that's immutable-post-creation (like
  `logGroupClass`) is only safe to set on a resource *being created for
  the first time*. Retrofitting it onto an already-deployed,
  explicitly-named resource forces a same-name replace that can strand
  CloudFormation in `UPDATE_ROLLBACK_FAILED` — a stuck state needing
  human/CLI intervention, not a clean auto-rollback. Check whether a
  resource already exists in the target environment before proposing any
  "just flip this immutable prop" change.
- `python3` invocations and shell redirection (`>`)/loops still need
  approval in this sandbox — use `jq`/Write/single commands (unchanged
  from 2026-11-09 lesson).

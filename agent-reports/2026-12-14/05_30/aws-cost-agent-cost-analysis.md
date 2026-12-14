# AWS cost · Dec 14
Month to date: $9.62 (Dec 1-14) · forecast $27.56 against the $30 goal ✅ (tight)
Since the last report (Dec 9): the pipeline resumed (devx's #297, merged Dec 8) and, with it, a brand-new cost line appeared Dec 10 that outran everything else — Step Functions' `OrderExecution` state machine logging at `LogLevel.ALL`. Still no CodeBuild/CodePipeline cost — no billed executions yet.

| Service | MTD (14d) | $/day (recent) | Trend |
|---|---|---|---|
| Amazon DynamoDB | $2.77 | ~$0.20-0.41 | traffic-driven, steady |
| Amazon S3 | $2.26 | ~$0.16-0.17 | steady, #303 fix pending (Seth) |
| AmazonCloudWatch | $1.45 | $0.29-0.37 (new, started Dec 10) | **fixed this run** |
| Amazon SQS | $0.69 | ~$0.08-0.13 | growing, not yet top 3 |
| Amazon Route 53 | $0.50 | flat zone fee | flat |
| Amazon SNS | $0.45 | ~$0.03-0.08 | growing, not yet top 3 |

Experiments: #294 (issue #293, S3 request-metrics) — still no new data; judge pushed again, revisit once a full week of post-pipeline-resume S3 data exists.

Top lines: **CloudWatch's new VendedLog-Bytes spike** — found the mechanism: `Nyc311OrderExecutionStateMachine` logs every state transition (`LogLevel.ALL`) for ~90 executions/day/env; `stepfunctions list-executions` sampled 200 runs, 191 succeeded, 0 failed — nearly all logged volume was happy-path noise. `describe-log-groups` confirmed `WarehouseRebuild`'s identical-pattern log groups sit at 0 bytes, so it's 100% OrderExecution. **DynamoDB** — re-confirmed no new angle (on-demand matches traffic swing, GSIs pruned, double-write correctness-load-bearing — prior runs' verdicts hold, no new evidence to reopen). **S3** — #303 (root cause: unfiltered `dt` reads against widening partition projection) is filed and accepted by Rex, waiting on Seth's admin-console access; not a code PR. Considered re-litigating wider Firehose buffering or small-file compaction again, but both still can't be scoped without #303's fix landing first.

This run: landed PR #309 (issue #308) on `cost/308-order-execution-log-level` — `Nyc311OrderExecutionStateMachine`'s log level `ALL` → `ERROR`. Build/lint/test:coverage (515/515, 100%) and `cdk synth` (Prod template: OrderExecution now `ERROR`, WarehouseRebuild still `ALL`, untouched) all green. Expected: CloudWatch VendedLog-Bytes back near $0/day, ~$9-10/month saved — checked via the same `ce get-cost-and-usage --filter SERVICE=AmazonCloudWatch --group-by USAGE_TYPE` call, ~1 week after merge+deploy. `ExecutionsFailed`/`TimedOut`/`Aborted` alarms are Step-Functions-service metrics, not log-group-derived, so no coverage lost; full execution history stays in the console either way.

Next: once #294 has a full week post-resume, judge it properly; once #303 lands, re-check S3's $/day; if pipeline execution volume resumes meaningfully, re-check CodeBuild/CodePipeline with fresh per-execution numbers (currently $0 MTD, no billed builds).

Tools: CE calls used: 4 of 8 (DAILY cost-by-service Dec 1-15, MONTHLY forecast, DAILY cost-by-service sum/re-check, DAILY CloudWatch-by-USAGE_TYPE). Non-CE: `logs describe-log-groups`, `stepfunctions list-state-machines`/`list-executions` — all succeeded.

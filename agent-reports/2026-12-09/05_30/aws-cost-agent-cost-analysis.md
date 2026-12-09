# AWS cost · Dec 9
Month to date: $4.45 (Dec 1-9) · forecast ~$20.64 against the $30 goal ✅
Since the last report (Dec 7): no open `cost/` PRs to tend. Pipeline hasn't run since Nov 28 (fixed source repo rename, PR #297, merged Dec 8 — no new execution yet), so CodeBuild/CodePipeline are still $0 and #294's diagnostic metrics filters haven't actually deployed. This run found #283's root cause by reading code instead.

| Service | MTD (9d) | $/day (9d) | Trend |
|---|---|---|---|
| Amazon S3 | $1.43 | $0.16 | Tier2 (GET/LIST) 300-430K req/day, growing |
| Amazon DynamoDB | $1.42 | $0.16 | steady, traffic-driven |
| Amazon Route 53 | $0.50 | flat monthly fee | flat |
| Amazon Simple Queue Service | $0.21 | $0.02-0.07 | normal once Dec's SQS free tier used |
| AWS Secrets Manager | $0.21 | $0.026 | flat, 2 secrets, both load-bearing |
| Amazon Kinesis Firehose | $0.16 | $0.017 | steady |

Experiments: #294 (issue #293) — judge date pushed past Dec 14; its CloudWatch filters never deployed (no pipeline execution since Nov 28), so there's no new data to judge yet.

Top lines: **S3** (#283) — found the actual mechanism this run, not just correlation: `wbr.sql`/`dispatch_efficiency_daily.sql` read every source table with **no `WHERE dt` filter**, and the Glue tables use partition projection `2026-09-01,NOW` — so Athena must resolve the full, ever-widening virtual-partition range on every run. Filed issue #303 (fix needs admin-console access to update the self-service job SQL, not a PR — and the bound can't be a blind 42-day cutoff without checking two correctness risks: stale "latest snapshot" rows and event-window boundaries). **DynamoDB** — no new angle; on-demand matches traffic swing, GSIs pruned, double-write correctness-load-bearing (all re-confirmed prior runs). **Route 53** — one zone, flat fee, nothing to consolidate. Also checked and ruled out this run: Secrets Manager (2 secrets, both actively used by smoke tests, $0.40/mo each is the minimum), SQS (normal post-free-tier usage across existing queues, nothing new), warehouse Firehose buffering/rebuild Lambda/schema service/code-quality-reports polling (none drive Tier2 volume at this scale).

This run: filed issue #303 (root cause for #283), tagged @Rex — no PR, since the fix is a job-SQL update via the existing admin console (`updateWarehouseJob`), not a deployable code change, and the correct window per table needs a judgment call I can't make read-only.

Next: once #303's fix lands (operationally, by whoever has admin access) or the pipeline resumes and #294's filters go live, re-check S3's $/day. If pipeline volume resumes, CodeBuild/CodePipeline return to #1 and get re-checked with fresh per-execution numbers.

Tools: CE calls used: 8 of 8 (DAILY cost-by-service, MONTHLY forecast, DAILY total, DAILY S3 USAGE_TYPE breakdown, DAILY S3 Tier2 UsageQuantity, 1 failed RESOURCE_ID attempt — unsupported dimension). Non-CE: `codepipeline list-pipeline-executions`/`get-pipeline-state`, `s3api list-bucket-metrics-configurations`, `secretsmanager list-secrets`, `sqs list-queues`, `gh issue view` — all succeeded.

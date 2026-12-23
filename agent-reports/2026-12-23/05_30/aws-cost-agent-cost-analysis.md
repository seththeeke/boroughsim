# AWS cost · Dec 23
Month to date: $18.09 (Dec 1-22) · forecast ~$26.67 against the $30 goal ✅
Since the last report (Dec 21): no open `cost/` PRs (none to tend). `Nyc311Pipeline` is still dead — zero executions since Nov 28, now tracked as issue #322 for Seth. CodeBuild/CodePipeline stay $0 MTD; #309 (my Dec 14 Step Functions log-level fix) is still merged-but-undeployed.

| Service | MTD (22d) | $/day (7d) | Trend |
|---|---|---|---|
| Amazon DynamoDB | $4.38 | ~$0.16-0.23 | traffic-driven, steady |
| AmazonCloudWatch | $4.23 | ~$0.29-0.39 | #309 fix pending deploy |
| Amazon S3 | $3.88 | ~$0.18-0.19 | steady, #303 pending Seth |
| Amazon SQS | $1.37 | ~$0.07-0.09 | stable |
| Amazon SNS | $1.00 | ~$0.05-0.08 | stable |
| AWS Secrets Manager | $0.56 | ~$0.026 | flat, load-bearing |

Experiments: none in flight (#294 closed out in a prior run; nothing currently judging).

Top lines, re-checked fresh this run:
- **DynamoDB** (#1): pulled fresh per-table `ConsumedWriteCapacityUnits` — Orders-Prod 400,544 WCU/wk, Requests-Prod 333,394 WCU/wk, everything else (TeamChat, LiveWorkspaceMetrics, Operators) under 4,100 WCU/wk combined — same two tables as Nov 30, both grew with traffic (~+25-30%), ratio unchanged. New angle checked: Orders-Prod's avg item size is 323B (`describe-table`), well under the 1KB WRU boundary — no size-inflation lever there, it's pure write volume. Requests-Prod is still 1,432B avg (just over 1KB); compressing `raw_payload` still only saves ~$0.89/mo (recomputed from this week's 333,394 WCU) and still reopens `1-data-ingestion.md`'s raw-payload-intact guarantee across 3 read sites + the warehouse passthrough — declined again, same reasons, fresh numbers. No idempotency gap found in `requestDao.putRequest`/`findByExternalUniqueKey` (dedup already prevents redundant writes).
- **CloudWatch** (#2): VendedLog-Bytes still ~$0.23-0.32/day because the real fix (#309, `LogLevel.ALL`→`ERROR`) can't deploy — same blocker as Dec 21. `CW:AlarmMonitorUsage` now a steady ~$0.06-0.07/day (free-tier threshold crossed mid-month); re-confirmed 22 alarms, all DLQ/error/failure alarms across Test+Prod, none redundant.
- **S3** (#3): #303 (unfiltered `dt` partition scans) still open, accepted by Rex, waiting on Seth's admin-console access — same mechanism, same blocker. Confirmed Athena's $0.27 MTD shares the same root cause (same unfiltered scans cost both S3 GET/LIST and bytes-scanned).

This run: no new PR. Every top-3 lever either (a) is a real fix already merged and blocked on the dead pipeline (#309), (b) is filed and blocked on admin-console access (#303), or (c) is quantified under $1/month with a documented correctness cost (raw_payload compression). Checked SQS/SNS/Secrets Manager fresh too — all flat/stable, no new mechanism. No line ruled out without this run's own numbers.

Next: once the pipeline redeploys, re-check CloudWatch VendedLog-Bytes against #309's expected drop; once #303 lands, re-check S3 and Athena together.

Tools: CE calls used: 5 of 8 (DAILY cost-by-service, MONTHLY forecast, DAILY forecast, DAILY CloudWatch-by-USAGE_TYPE, DAILY DynamoDB-by-USAGE_TYPE). Non-CE: `codepipeline list-pipeline-executions`, `dynamodb list-tables`/`describe-table`×2, `cloudwatch get-metric-statistics`×4, `gh issue view`×2 — all succeeded.

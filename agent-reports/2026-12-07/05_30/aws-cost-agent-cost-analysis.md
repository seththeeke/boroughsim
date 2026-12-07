# AWS cost · Dec 7
Month to date: $3.32 (Dec 1-6) · forecast $20.34 against the $30 goal ✅
Since the last report (Dec 2): no pipeline execution since Nov 28 — zero commits means **CodeBuild and CodePipeline are $0 MTD**, confirming the "run-rate driven, not compute-sizing" finding with a live data point. #283 (S3 `Requests-Tier2` spike) is still open; this run ships Rex's directed diagnostic for it.

| Service | MTD (6d) | $/day (6d) | Trend |
|---|---|---|---|
| Amazon DynamoDB | $1.13 | $0.19 | steady, traffic-driven |
| Amazon S3 | $1.01 | $0.17 | elevated — #283's `Requests-Tier2` spike persists |
| Amazon Route 53 | $0.50 | one-time (monthly zone fee, billed Dec 1) | flat |
| AWS Secrets Manager | $0.15 | $0.025 | steady |
| Amazon Kinesis Firehose | $0.13 | $0.021 | steady |
| Amazon SNS | $0.11 | $0.018 | steady |

Experiments: PR #294 (issue #293) — diagnostic, not a saving; adds ~$1-3/mo in CloudWatch request-metrics cost to find #283's driver; judge ~Dec 14.

Top lines (current top 3 by MTD spend — CodeBuild/CodePipeline are $0 this month, no executions, so not in today's top 3): **DynamoDB** — on-demand billing matches 10-20x daily traffic swing (confirmed repeatedly); GSIs already pruned (#183); event+projection double-write is correctness-load-bearing. No new angle, not re-litigated without new evidence. **S3** — `Requests-Tier2` still running 3-5x above the early-Nov baseline (issue #283). Three fixes considered there (wider Firehose buffering, partition-pruned Athena queries, small-file compaction) but none can be scoped without knowing which prefix/operation dominates — hence this run's diagnostic. **Route 53** — $0.50/month is the flat hosted-zone fee; confirmed via `list-hosted-zones` there's exactly one zone (`boroughsim.com`, shared per CLAUDE.md's customer/DNS design) — nothing to consolidate, and removing it would break every custom domain in both environments. Not a candidate.

This run: landed PR #294 (issue #293, follow-up to #283) on `cost/293-warehouse-request-metrics` — two `BucketMetrics` filters (`Data` on `data/`, `AthenaResults` on `athena-results/`) on `nyc311-warehouse-prod` only (Test untouched, to limit the filters' own request-volume-based cost). Build/lint/test:coverage (515/515, 100% coverage) and `cdk synth` all green in `cdk/`; synth confirms Prod's warehouse bucket gets `MetricsConfigurations` and Test's doesn't. This is instrumentation, not a saving by itself — it's what Rex asked for in #283's thread (cheaper than CloudTrail data events) so a real fix can be scoped next week.

Next: once #294's metrics show which prefix dominates (likely next judge date ~Dec 14), file the actual S3 fix. If pipeline activity resumes, CodeBuild/CodePipeline return to #1 and get re-checked with fresh per-execution numbers — all prior verdicts there (ARM Synth, batching, npm caching) stay in memory but aren't being re-asserted blind.

Tools: CE calls used: 3 of 8 (DAILY cost-by-service Dec 1-8, MONTHLY forecast, DAILY CloudWatch-by-usage-type Nov 20-Dec 8). Non-CE calls: `codepipeline list-pipeline-executions`, `cloudwatch describe-alarms`, `s3api list-buckets`/`list-bucket-metrics-configurations`, `route53 list-hosted-zones` — all succeeded.

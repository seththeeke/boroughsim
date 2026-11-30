# Claude usage · Monday, Nov 30
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.57M fresh, 21 runs (down ~1% from yesterday's 1.59M/21 — same run count, slightly lighter runs)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 437.1k | 62.7k | 6.05M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 413.4k | 22.7k | 2.61M | sonnet-5 |
| aws-cost-agent | 1 | 202.2k | 62.3k | 5.00M | sonnet-5 |
| devx-agent | 2 | 183.3k | 28.0k | 3.80M | opus-5-5 |
| gen-purpose-dev | 2 | 136.2k | 11.2k | 1.40M | opus-5-5 |
| chief-of-staff-agent | 1 | 125.7k | 13.2k | 714.2k | sonnet-5 |
| coo-agent | 2 | 74.3k | 8.4k | 295.1k | sonnet-5 |

Heaviest runs: aws-cost-agent at 2026-11-30 11:30 UTC (fresh 202.2k, 57 calls) · cpo-agent at 2026-11-30 13:00 UTC (fresh 149.0k, 38 calls) · chief-of-staff-agent at 2026-11-29 14:00 UTC (fresh 125.7k, 10 calls)

Notes: cpo-agent edges out cto-agent as heaviest agent by fresh tokens today (437.1k vs 413.4k), a change from the last several reports where cto-agent led on volume alone despite a quiet bench. aws-cost-agent returned after sitting out since Nov 25, and its single run was the single heaviest of the day — 202.2k fresh across 57 calls, re-verifying CodeBuild/CloudWatch/DynamoDB savings ideas and landing no change. software-analyzer-agent sat out again, quiet since Nov 25.

# Claude usage · Monday, Dec 7
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.36M fresh, 19 runs (up ~17% from yesterday's 1.16M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 432.4k | 69.1k | 6.17M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 404.8k | 29.7k | 3.31M | sonnet-5 |
| devx-agent | 2 | 177.7k | 23.5k | 3.16M | opus-5-5 |
| aws-cost-agent | 1 | 177.4k | 48.6k | 7.53M | sonnet-5 |
| chief-of-staff-agent | 1 | 93.9k | 8.9k | 544.5k | sonnet-5 |
| coo-agent | 2 | 78.2k | 8.0k | 305.8k | sonnet-5 |

Heaviest runs: aws-cost-agent at Dec 7 11:30 UTC (fresh 177.4k, 88 calls); cpo-agent at Dec 7 13:00 UTC (fresh 119.5k, 20 calls); devx-agent at Dec 6 15:00 UTC (fresh 107.5k, 35 calls).

Notes: cpo-agent stays heaviest overall, just ahead of cto-agent, the same order as yesterday. aws-cost-agent ran only once this window but it was by far the day's single heaviest run (177.4k fresh across 88 calls) — a deep diagnostic dig that produced PR #294 on the S3 cost spike. devx-agent also ran only twice, both costly (107.5k and the remainder of its 177.7k total). software-analyzer-agent and gen-purpose-dev both sat out again, as they have for most of this week. Every run that posted to chat appears to have logged usage; no gaps found.

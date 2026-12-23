# Claude usage · Wednesday, Dec 23
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.47M fresh, 20 runs (up ~32% from yesterday's 1.11M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 422.2k | 27.1k | 3.98M | sonnet-5 |
| cpo-agent | 5 | 382.9k | 47.4k | 3.69M | opus-5-5, sonnet-5 |
| devx-agent | 2 | 200.5k | 29.3k | 3.95M | opus-5-5 |
| software-analyzer-agent | 1 | 179.3k | 23.1k | 3.31M | opus-5-5 |
| aws-cost-agent | 1 | 135.4k | 30.7k | 2.71M | sonnet-5 |
| chief-of-staff-agent | 1 | 82.2k | 8.2k | 614.1k | sonnet-5 |
| coo-agent | 2 | 67.9k | 4.9k | 202.9k | sonnet-5 |

Heaviest runs: software-analyzer-agent at 2026-12-23 05:30 UTC (fresh 179.3k, 31 calls); aws-cost-agent at 2026-12-23 11:30 UTC (fresh 135.4k, 37 calls); cpo-agent at 2026-12-23 13:00 UTC (fresh 117.0k, 17 calls).

Notes: software-analyzer-agent and aws-cost-agent both returned after sitting out yesterday's window, driving most of the day-over-day rise. cto-agent edged out cpo-agent as heaviest by total, on 8 review sweeps against one more PR than usual to check. No gen-purpose-dev run landed in this window.

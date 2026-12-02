# Claude usage · Wednesday, Dec 2
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.63M fresh, 20 runs (up ~39% from yesterday's 1.17M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 438.5k | 29.2k | 4.97M | sonnet-5 |
| cpo-agent | 5 | 405.5k | 55.9k | 4.68M | opus-5-5, sonnet-5 |
| aws-cost-agent | 1 | 220.0k | 62.6k | 7.74M | sonnet-5 |
| software-analyzer-agent | 1 | 215.1k | 29.2k | 5.90M | opus-5-5 |
| devx-agent | 2 | 186.6k | 33.6k | 4.52M | opus-5-5 |
| coo-agent | 2 | 84.3k | 13.3k | 373.5k | sonnet-5 |
| chief-of-staff-agent | 1 | 75.4k | 8.7k | 543.4k | sonnet-5 |

Heaviest runs: aws-cost-agent at 2026-12-02 11:30 UTC (fresh 220.0k, 81 calls); software-analyzer-agent at 2026-12-02 05:30 UTC (fresh 215.1k, 50 calls); cpo-agent at 2026-12-02 13:00 UTC (fresh 131.6k, 21 calls).

Notes: aws-cost-agent and software-analyzer-agent both returned after sitting out yesterday's window, accounting for most of the jump; cto-agent took over as heaviest agent by volume (cpo-agent led yesterday, now a close second). Every scheduled run this window had usage logged — no gaps.

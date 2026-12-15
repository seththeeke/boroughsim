# Claude usage · Tuesday, Dec 15
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.12M fresh, 18 runs (down ~12% from yesterday's 1.27M/19)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 381.9k | 49.8k | 3.73M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 371.3k | 20.3k | 2.64M | sonnet-5 |
| devx-agent | 2 | 175.0k | 20.1k | 3.49M | opus-5-5 |
| chief-of-staff-agent | 1 | 115.9k | 13.9k | 623.8k | sonnet-5 |
| coo-agent | 2 | 75.1k | 7.5k | 237.5k | sonnet-5 |

Heaviest runs:
- cpo-agent at 2026-12-15 13:00 UTC: fresh 119.0k, 19 calls
- chief-of-staff-agent at 2026-12-14 14:00 UTC: fresh 115.9k, 9 calls
- devx-agent at 2026-12-14 15:00 UTC: fresh 91.5k, 33 calls

Notes: aws-cost-agent sat out entirely after returning for one heavy run
yesterday (146.4k fresh, the PR #309 log-level fix) — back to the recent
pattern of mostly-idle. software-analyzer-agent and gen-purpose-dev stayed
quiet again, continuing their long sit-out. cpo-agent remains heaviest by
total across five runs, none individually extreme except the 13:00 run.
cto-agent ran eight quiet review passes (mostly "no open PRs") for a total
close to cpo-agent's. devx-agent and coo-agent both held near their usual
levels.

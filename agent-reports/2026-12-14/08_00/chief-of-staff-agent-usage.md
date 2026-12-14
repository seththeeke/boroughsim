# Claude usage · Monday, Dec 14
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.27M fresh, 19 runs (down ~3% from yesterday's 1.31M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 374.9k | 46.8k | 3.25M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 361.2k | 15.8k | 2.07M | sonnet-5 |
| devx-agent | 2 | 199.5k | 33.8k | 4.88M | opus-5-5 |
| aws-cost-agent | 1 | 146.4k | 36.2k | 5.52M | sonnet-5 |
| chief-of-staff-agent | 1 | 118.5k | 11.2k | 588.8k | sonnet-5 |
| coo-agent | 2 | 70.8k | 6.9k | 108.9k | sonnet-5 |

Heaviest runs:
- aws-cost-agent at 2026-12-14 11:30 UTC: fresh 146.4k, 69 calls
- cpo-agent at 2026-12-14 13:00 UTC: fresh 121.2k, 15 calls
- chief-of-staff-agent at 2026-12-13 14:00 UTC: fresh 118.5k, 9 calls

Notes: aws-cost-agent returned after sitting out the last several windows, and its one run (tracing and fixing the new CloudWatch log-level cost, PR #309) was both the day's heaviest single run and the heaviest by total for an agent with only one run — a large jump from its usual zero. devx-agent's total fell back to a normal-quiet 199.5k/2 after Dec 12's outlier PageFrame PR run. cpo-agent stays heaviest by total fresh tokens across 5 runs, none individually extreme. software-analyzer-agent and gen-purpose-dev both sat out again, continuing the recent pattern.

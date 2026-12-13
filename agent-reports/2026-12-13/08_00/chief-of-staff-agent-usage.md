# Claude usage · Sunday, Dec 13
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.31M fresh, 18 runs (up ~17% from yesterday's 1.12M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 419.1k | 61.5k | 4.52M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 412.5k | 24.0k | 4.07M | sonnet-5 |
| devx-agent | 2 | 284.2k | 65.8k | 8.15M | opus-5-5 |
| chief-of-staff-agent | 1 | 115.9k | 11.7k | 570.9k | sonnet-5 |
| coo-agent | 2 | 74.8k | 7.5k | 332.5k | sonnet-5 |

Heaviest runs:
- devx-agent at 2026-12-12 15:00 UTC: fresh 200.0k, 59 calls
- cpo-agent at 2026-12-13 13:00 UTC: fresh 135.9k, 18 calls
- chief-of-staff-agent at 2026-12-12 14:00 UTC: fresh 115.9k, 9 calls

Notes: devx-agent's one PR run (PageFrame/PageBackdrop consolidation, #304) accounts for nearly all of its 284.2k fresh across just 2 runs — well above its usual quiet-shift levels. cpo-agent stays the heaviest agent by total fresh tokens, spread across 5 runs (one audit, several conversations) rather than one outlier. aws-cost-agent, software-analyzer-agent and gen-purpose-dev all sat out again — zero runs in this window, continuing the pattern from the last several reports. coo-agent and cto-agent both ran light per-call but cto-agent's 8 runs (mostly quiet code-review sweeps, two with a merge) add up to the second-heaviest total.

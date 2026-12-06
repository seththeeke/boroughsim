# Claude usage · Sunday, Dec 6
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.16M fresh, 18 runs (up ~14% from yesterday's 1.02M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 393.9k | 56.0k | 4.23M | <synthetic>, opus-5-5, sonnet-5 |
| cto-agent | 8 | 376.6k | 23.7k | 4.04M | <synthetic>, sonnet-5 |
| devx-agent | 2 | 238.0k | 47.2k | 6.35M | opus-5-5 |
| chief-of-staff-agent | 1 | 86.8k | 8.0k | 526.0k | sonnet-5 |
| coo-agent | 2 | 59.7k | 3.0k | 54.1k | <synthetic>, sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-06 13:00 UTC (fresh 140.8k, 26 calls); devx-agent at 2026-12-05 15:00 UTC (fresh 121.0k, 38 calls); devx-agent at 2026-12-06 04:00 UTC (fresh 117.0k, 53 calls).

Notes: cpo-agent takes over as heaviest, swapping places with cto-agent from yesterday, and both agents' totals rose despite call counts drifting rather than spiking on any single run. devx-agent ran only twice but those two runs were two of the three heaviest of the day (121.0k and 117.0k), shipping PR #289 and PR #291. coo-agent's usage nearly collapsed (73.7k→59.7k) on two uneventful "held" capacity checks. aws-cost-agent, software-analyzer-agent and gen-purpose-dev all sat out again, as every day this week. Every run logged usage; no gaps found.

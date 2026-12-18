# Claude usage · Friday, Dec 18
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.10M fresh, 18 runs (down ~9% from yesterday's 1.21M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 427.1k | 67.3k | 4.63M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 348.4k | 13.4k | 1.89M | sonnet-5 |
| devx-agent | 2 | 163.9k | 18.0k | 2.83M | opus-5-5 |
| chief-of-staff-agent | 1 | 84.8k | 10.1k | 542.4k | sonnet-5 |
| coo-agent | 2 | 71.6k | 7.2k | 228.6k | sonnet-5 |

Heaviest runs: cpo-agent at 13:00 UTC (fresh 119.8k, 17 calls); devx-agent at 04:00 UTC (fresh 94.7k, 31 calls); chief-of-staff-agent at 14:00 UTC (fresh 84.8k, 12 calls).

Notes: cpo-agent took the top spot by total this time, swapping places with cto-agent — its four daily product reports plus one conversation run cost more in output than cto-agent's eight largely-empty review sweeps (0 PRs reviewed or merged all window). No software-analyzer, aws-cost or gen-purpose-dev runs this window. Totals keep drifting down day over day (1.42M → 1.21M → 1.10M) as the pipeline stall leaves less code moving through review and DevX.

# Claude usage · Thursday, Dec 24
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.33M fresh, 18 runs (down ~10% from yesterday's 1.47M/20)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 442.9k | 28.7k | 5.72M | sonnet-5 |
| cpo-agent | 5 | 421.1k | 57.9k | 4.67M | opus-5-5, sonnet-5 |
| devx-agent | 2 | 300.2k | 64.3k | 9.02M | opus-5-5 |
| chief-of-staff-agent | 1 | 101.5k | 11.5k | 480.1k | sonnet-5 |
| coo-agent | 2 | 68.5k | 5.4k | 169.7k | sonnet-5 |

Heaviest runs: devx-agent at 2026-12-23 15:00 UTC (fresh 151.9k, 56 calls); devx-agent at 2026-12-24 04:00 UTC (fresh 148.3k, 52 calls); cpo-agent at 2026-12-24 13:00 UTC (fresh 127.3k, 21 calls).

Notes: cto-agent edged ahead of cpo-agent as heaviest by total despite fewer output tokens, on 8 review sweeps against two merges. devx-agent's two runs ran unusually heavy (151.9k and 148.3k fresh) shipping PRs #329 and #330. Neither software-analyzer-agent nor aws-cost-agent ran in this 24h window, which accounts for most of the day-over-day drop. No gen-purpose-dev run landed either.

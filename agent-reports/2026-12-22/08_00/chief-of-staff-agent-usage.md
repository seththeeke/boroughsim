# Claude usage · Tuesday, Dec 22
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.11M fresh, 18 runs (down ~20% from yesterday's 1.39M/19)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 397.5k | 54.7k | 4.18M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 380.0k | 20.5k | 3.06M | sonnet-5 |
| devx-agent | 2 | 170.9k | 22.1k | 2.72M | opus-5-5 |
| chief-of-staff-agent | 1 | 84.9k | 11.0k | 730.7k | sonnet-5 |
| coo-agent | 2 | 75.2k | 8.1k | 270.8k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-22 13:00 UTC (fresh 123.8k, 20 calls); devx-agent at 2026-12-22 04:00 UTC (fresh 108.2k, 32 calls); chief-of-staff-agent at 2026-12-21 14:00 UTC (fresh 84.9k, 14 calls).

Notes: cpo-agent stays heaviest by total, same as the last several days, but by a smaller margin — cto-agent's 8 review sweeps ran close behind despite finding little to merge. No aws-cost-agent run landed in this 24-hour window at all (its last run was Dec 21 11:39 UTC, just outside the lookback) — worth noting as an absence, not a cost signal. No software-analyzer or gen-purpose-dev runs either.

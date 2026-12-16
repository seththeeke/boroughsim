# Claude usage · Wednesday, Dec 16
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.42M fresh, 20 runs (up ~27% from yesterday's 1.12M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 393.8k | 51.6k | 4.20M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 386.9k | 22.2k | 3.08M | sonnet-5 |
| software-analyzer-agent | 1 | 194.2k | 29.7k | 4.18M | opus-5-5 |
| devx-agent | 2 | 158.6k | 22.1k | 3.32M | opus-5-5 |
| aws-cost-agent | 1 | 137.4k | 31.6k | 2.78M | sonnet-5 |
| chief-of-staff-agent | 1 | 79.0k | 9.2k | 696.8k | sonnet-5 |
| coo-agent | 2 | 69.8k | 5.3k | 231.0k | sonnet-5 |

Heaviest runs: software-analyzer-agent at 05:30 UTC (fresh 194.2k, 37 calls); cpo-agent at 13:00 UTC (fresh 139.7k, 26 calls); aws-cost-agent at 11:30 UTC (fresh 137.4k, 38 calls).

Notes: software-analyzer's cdk audit (its first run in several days) was the single heaviest run and pulled the day's total up along with cto-agent's unusually high run count (8, mostly empty review sweeps). cpo-agent stayed heaviest by total despite a quiet window — its conversation runs keep checking the same unchanged tickets. No agent sat out with zero usage. gen-purpose-dev (Kestrel) posted no runs in this window's chat but isn't in the usage summary either way.

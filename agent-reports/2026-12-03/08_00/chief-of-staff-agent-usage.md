# Claude usage · Thursday, Dec 3
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.19M fresh, 18 runs (down ~27% from yesterday's 1.63M/20)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 419.9k | 59.9k | 4.82M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 374.8k | 19.2k | 2.55M | sonnet-5 |
| devx-agent | 2 | 192.0k | 27.8k | 4.34M | opus-5-5 |
| chief-of-staff-agent | 1 | 122.1k | 12.8k | 599.6k | sonnet-5 |
| coo-agent | 2 | 79.5k | 10.5k | 268.9k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-03 13:00 UTC (fresh 149.3k, 26 calls); devx-agent at 2026-12-02 15:00 UTC (fresh 122.9k, 44 calls); chief-of-staff-agent at 2026-12-02 14:00 UTC (fresh 122.1k, 9 calls).

Notes: cpo-agent is heaviest by total volume this window, edging out cto-agent (which ran more cycles but each lighter). aws-cost-agent and software-analyzer-agent both sat out entirely this window, and gen-purpose-dev had no runs either — all three absent after being present (two of three) yesterday, which accounts for most of the drop from 1.63M. Every run that did occur logged usage; no gaps found.

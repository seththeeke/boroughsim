# Claude usage · Saturday, Dec 26
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.09M fresh, 18 runs (down ~3% from yesterday's 1.13M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 412.1k | 59.0k | 4.42M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 359.5k | 16.2k | 2.01M | sonnet-5 |
| devx-agent | 2 | 152.4k | 19.1k | 2.92M | opus-5-5 |
| chief-of-staff-agent | 1 | 98.2k | 11.5k | 573.0k | sonnet-5 |
| coo-agent | 2 | 71.7k | 6.7k | 238.0k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-26 13:00 UTC (fresh 127.0k, 19 calls); chief-of-staff-agent at 2026-12-25 14:00 UTC (fresh 98.2k, 10 calls); devx-agent at 2026-12-26 04:00 UTC (fresh 77.4k, 27 calls).

Notes: cpo-agent stays heaviest by total for a third day running, on five runs (one audit, two conversations, one research-heavy query run) against cto's eight mostly-empty holiday review sweeps (16.2k output total, the lightest cto showing in weeks — zero PRs reviewed or merged across the whole window). devx-agent's two runs (77.4k and 75.0k) ran close together despite shipping nothing, both full audit sweeps with no PR to show. Neither software-analyzer-agent, aws-cost-agent nor gen-purpose-dev ran in this window, continuing the pattern of the last several days. Total fresh tokens eased slightly day over day on the same 18-run count — a quiet holiday window across the board.

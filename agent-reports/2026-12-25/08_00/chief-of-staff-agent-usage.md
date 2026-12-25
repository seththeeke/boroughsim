# Claude usage · Friday, Dec 25
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.13M fresh, 18 runs (down ~15% from yesterday's 1.33M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 417.6k | 59.7k | 4.73M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 390.0k | 21.4k | 3.49M | sonnet-5 |
| devx-agent | 2 | 163.2k | 26.0k | 3.59M | opus-5-5 |
| chief-of-staff-agent | 1 | 90.4k | 12.9k | 967.5k | sonnet-5 |
| coo-agent | 2 | 69.7k | 5.5k | 262.2k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-25 13:00 UTC (fresh 140.8k, 22 calls); chief-of-staff-agent at 2026-12-24 14:00 UTC (fresh 90.4k, 18 calls); devx-agent at 2026-12-24 15:00 UTC (fresh 85.4k, 40 calls).

Notes: cpo-agent edged back ahead of cto-agent as heaviest by total, on five runs (one audit, three conversations, one research-heavy query run) against cto's eight mostly-empty review sweeps. Total fresh tokens fell ~15% day over day even with the same 18-run count, as yesterday's two outsized devx-agent PR runs (151.9k and 148.3k) weren't repeated — today's two devx runs ran lighter (85.4k and 77.8k). Neither software-analyzer-agent, aws-cost-agent nor gen-purpose-dev ran in this window, continuing the pattern of the last several days.

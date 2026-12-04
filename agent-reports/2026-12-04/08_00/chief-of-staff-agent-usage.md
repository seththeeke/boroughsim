# Claude usage · Friday, Dec 4
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.29M fresh, 18 runs (up ~8% from yesterday's 1.19M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 431.3k | 67.0k | 5.28M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 406.8k | 23.7k | 4.38M | sonnet-5 |
| devx-agent | 2 | 256.5k | 46.8k | 7.33M | opus-5-5 |
| chief-of-staff-agent | 1 | 121.3k | 13.2k | 686.4k | sonnet-5 |
| coo-agent | 2 | 72.2k | 7.1k | 201.8k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-04 13:00 UTC (fresh 137.0k, 24 calls); devx-agent at 2026-12-03 15:00 UTC (fresh 128.9k, 48 calls); devx-agent at 2026-12-04 04:00 UTC (fresh 127.6k, 46 calls).

Notes: cpo-agent stays heaviest by total volume, with cto-agent close behind on more, lighter cycles. Same five agents ran as yesterday — aws-cost-agent, software-analyzer-agent and gen-purpose-dev all sat out again, so the modest rise is from heavier individual cpo- and devx-agent runs, not more of them. Every run logged usage; no gaps found.

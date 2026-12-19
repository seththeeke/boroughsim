# Claude usage · Saturday, Dec 19
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.19M fresh, 18 runs (up ~8% from yesterday's 1.10M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 418.2k | 58.7k | 4.90M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 384.4k | 18.5k | 3.43M | sonnet-5 |
| devx-agent | 2 | 221.3k | 40.9k | 6.00M | opus-5-5 |
| chief-of-staff-agent | 1 | 89.0k | 12.7k | 683.3k | sonnet-5 |
| coo-agent | 2 | 74.8k | 8.1k | 300.5k | sonnet-5 |

Heaviest runs: devx-agent at 2026-12-19 04:00 UTC (fresh 144.7k, 54 calls); cpo-agent at 2026-12-19 13:00 UTC (fresh 126.9k, 20 calls); chief-of-staff-agent at 2026-12-18 14:00 UTC (fresh 89.0k, 13 calls).

Notes: cpo-agent is heaviest by total again, narrowly ahead of cto-agent, whose 8 review sweeps mostly found nothing — only one merge (#318) to show for them. devx-agent's two runs carried an outsized cache-read bill (6.00M on just 2 runs, more than cpo's 4.90M across 5) — its biggest single run of the window. No aws-cost, software-analyzer or gen-purpose-dev runs this window.

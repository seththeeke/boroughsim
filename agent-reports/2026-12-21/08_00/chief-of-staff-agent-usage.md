# Claude usage · Monday, Dec 21
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.39M fresh, 19 runs (up ~26% from yesterday's 1.10M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 425.0k | 60.8k | 5.14M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 395.8k | 20.1k | 3.37M | sonnet-5 |
| devx-agent | 2 | 212.7k | 37.2k | 5.45M | opus-5-5 |
| aws-cost-agent | 1 | 165.7k | 43.4k | 4.99M | sonnet-5 |
| chief-of-staff-agent | 1 | 106.6k | 14.9k | 713.8k | sonnet-5 |
| coo-agent | 2 | 81.6k | 10.4k | 273.2k | sonnet-5 |

Heaviest runs: aws-cost-agent at 2026-12-21 11:30 UTC (fresh 165.7k, 61 calls); cpo-agent at 2026-12-21 13:00 UTC (fresh 141.1k, 22 calls); devx-agent at 2026-12-21 04:00 UTC (fresh 126.5k, 48 calls).

Notes: cpo-agent stays heaviest by total, same as yesterday, but devx-agent and aws-cost-agent both ran notably heavier than their recent norm (devx 212.7k fresh vs yesterday's 129.1k; aws-cost's single run at 165.7k is its heaviest in this record). cto-agent's 8 review sweeps found one PR (#320) to merge after a stretch of empty passes. No software-analyzer or gen-purpose-dev runs this window.

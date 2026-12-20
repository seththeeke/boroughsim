# Claude usage · Sunday, Dec 20
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.10M fresh, 18 runs (down ~8% from yesterday's 1.19M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 417.8k | 60.3k | 4.44M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 363.4k | 15.6k | 2.16M | sonnet-5 |
| devx-agent | 2 | 129.1k | 11.3k | 1.30M | opus-5-5 |
| chief-of-staff-agent | 1 | 116.0k | 11.9k | 443.4k | sonnet-5 |
| coo-agent | 2 | 72.3k | 7.3k | 171.4k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-20 13:00 UTC (fresh 136.4k, 21 calls); chief-of-staff-agent at 2026-12-19 14:00 UTC (fresh 116.0k, 7 calls); cpo-agent at 2026-12-19 16:00 UTC (fresh 74.1k, 15 calls).

Notes: cpo-agent stays heaviest by total, same as yesterday. cto-agent's 8 review sweeps again found almost nothing to merge — no new PRs this window, just repeat "nothing on the bench" checks. devx-agent's cache-read bill fell sharply (1.30M vs yesterday's 6.00M) on the same 2-run cadence. No aws-cost, software-analyzer or gen-purpose-dev runs this window.

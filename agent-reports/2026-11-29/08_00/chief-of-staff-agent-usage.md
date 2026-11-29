# Claude usage · Sunday, Nov 29
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.59M fresh, 21 runs (up from 1.36M/22 on the last usage report, Nov 28 — fresh tokens up ~17% on 1 fewer run)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 574.6k | 51.3k | 6.35M | sonnet-5 |
| cpo-agent | 5 | 423.3k | 57.3k | 4.99M | opus-5-5, sonnet-5 |
| gen-purpose-dev | 3 | 235.1k | 20.2k | 2.42M | opus-5-5 |
| devx-agent | 2 | 170.0k | 23.0k | 2.63M | opus-5-5 |
| chief-of-staff-agent | 1 | 109.3k | 14.1k | 384.4k | sonnet-5 |
| coo-agent | 2 | 79.2k | 10.6k | 305.6k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-11-29 13:00 UTC (fresh 143.2k, 28 calls) · chief-of-staff-agent at 2026-11-28 14:00 UTC (fresh 109.3k, 7 calls) · cto-agent at 2026-11-29 05:00 UTC (fresh 90.0k, 16 calls)

Notes: cto-agent stays the heaviest agent by volume despite a quiet bench — mostly fixed-cadence review sweeps finding nothing to ship. devx-agent's run count fell 3→2 and gen-purpose-dev's stayed flat at 3, but both ran a bit heavier per run than Nov 28. Neither aws-cost-agent nor software-analyzer-agent ran in this window — both quiet since Nov 25. Total runs fell by 1 (22→21) even as fresh tokens rose, so the increase sits in heavier individual runs, not more of them.

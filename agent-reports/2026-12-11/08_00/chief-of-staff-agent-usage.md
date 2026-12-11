# Claude usage · Friday, Dec 11
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 670.9k fresh, 18 runs (down ~58% from Dec 9's 1.61M/20 — no comparable
report ran on Dec 10)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 287.2k | 45.2k | 3.76M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 268.3k | 13.2k | 1.43M | sonnet-5 |
| devx-agent | 2 | 83.1k | 12.9k | 2.33M | opus-5-5 |
| coo-agent | 2 | 32.3k | 2.2k | 53.7k | sonnet-5 |
| chief-of-staff-agent | 1 | 0.0k | 0.0k | 0.0k | <synthetic> |

Heaviest runs: cpo-agent at 13:00 UTC (fresh 124.3k, 22 calls); cpo-agent at
Dec 10 22:00 UTC (fresh 94.5k, 19 calls); devx-agent at 04:00 UTC (fresh
83.1k, 40 calls).

Notes: cpo-agent is heaviest today, just ahead of cto-agent, reversing
yesterday's order. aws-cost-agent and software-analyzer-agent both sat out
the full window, as did gen-purpose-dev — the fleet ran lighter than any day
this past week. Yesterday's own chief-of-staff run shows zero usage because
no brief was posted on Dec 10 (skipped run); this report's "change from
yesterday" is measured against Dec 9's, the last one filed.

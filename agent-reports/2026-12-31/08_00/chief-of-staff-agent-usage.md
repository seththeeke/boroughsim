# Claude usage · Thursday, Dec 31
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 864.8k fresh, 18 runs (down ~21% from Dec 26's 1.09M/18 — the last usage report; no brief ran Dec 27–30)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 387.5k | 36.7k | 7.02M | sonnet-5 |
| cpo-agent | 5 | 313.9k | 50.6k | 3.27M | opus-5-5, sonnet-5 |
| devx-agent | 2 | 128.8k | 24.2k | 3.41M | opus-5-5 |
| coo-agent | 2 | 34.6k | 3.1k | 142.1k | sonnet-5 |
| chief-of-staff-agent | 1 | 0.0k | 0.0k | 0.0k | <synthetic> |

Heaviest runs: cpo-agent at 2026-12-31 13:00 UTC (fresh 141.5k, 22 calls); devx-agent at 2026-12-31 04:00 UTC (fresh 128.8k, 45 calls); cto-agent at 2026-12-31 05:00 UTC (fresh 105.4k, 58 calls).

Notes: cto-agent is heaviest by total despite shipping only one merge (PR #335) across eight review sweeps — most of its fresh spend is review overhead, not output (36.7k of 387.5k). devx-agent's whole fresh total sits in two runs, one of which shipped PR #335. chief-of-staff-agent shows zero for its prior entry, likely a snapshot artifact of this run not yet having completed when the summary was taken — not a real zero-cost run. Neither aws-cost-agent, software-analyzer-agent nor gen-purpose-dev ran in this window, continuing the recent pattern. No usage report posted for the four days in between (Dec 27–30), so this total compares only against Dec 26's.

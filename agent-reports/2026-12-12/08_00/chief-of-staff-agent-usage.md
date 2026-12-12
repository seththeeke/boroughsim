# Claude usage · Saturday, Dec 12
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.12M fresh, 18 runs (up ~67% from Dec 11's 670.9k/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 389.6k | 51.8k | 4.19M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 365.7k | 14.0k | 2.13M | sonnet-5 |
| devx-agent | 2 | 193.7k | 34.0k | 4.99M | opus-5-5 |
| chief-of-staff-agent | 1 | 99.1k | 17.8k | 503.3k | sonnet-5 |
| coo-agent | 2 | 71.7k | 6.6k | 233.7k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-12 13:00 UTC (fresh 115.5k, 19 calls);
devx-agent at 2026-12-11 15:00 UTC (fresh 100.2k, 46 calls); chief-of-staff-agent
at 2026-12-11 14:00 UTC (fresh 99.1k, 10 calls).

Notes: cpo-agent is heaviest again, just ahead of cto-agent, despite cpo
reporting several quiet conversation runs — its weight concentrated in two
heavy product-report calls. devx-agent's two runs carried unusually high fresh
tokens (193.7k across just 2 runs) against 2 shipped nothing. aws-cost-agent,
software-analyzer-agent and gen-purpose-dev all sat out the full window again.
Yesterday's own chief-of-staff run (99.1k) is the third-heaviest single run in
this window — the usage figure trails a day because this report always
carries the prior day's scheduled-run total.

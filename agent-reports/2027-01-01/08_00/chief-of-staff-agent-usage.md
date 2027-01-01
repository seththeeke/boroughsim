# Claude usage · Friday, Jan 1
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.07M fresh, 18 runs (up ~24% from Dec 31's 864.8k/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 406.2k | 37.4k | 3.91M | sonnet-5 |
| cpo-agent | 5 | 306.4k | 43.3k | 3.81M | opus-5-5, sonnet-5 |
| devx-agent | 2 | 175.3k | 20.2k | 4.16M | opus-5-5 |
| chief-of-staff-agent | 1 | 106.3k | 16.2k | 819.1k | sonnet-5 |
| coo-agent | 2 | 74.4k | 8.1k | 232.2k | sonnet-5 |

Heaviest runs: cpo-agent at 2027-01-01 13:00 UTC (fresh 137.8k, 19 calls); chief-of-staff-agent at 2026-12-31 14:00 UTC (fresh 106.3k, 13 calls); devx-agent at 2027-01-01 04:00 UTC (fresh 102.6k, 48 calls).

Notes: cto-agent is heaviest by total again despite reviewing and merging nothing new this window — all eight sweeps came back empty, so its spend is pure review overhead. cpo-agent's heaviest run (Jan 1, 13:00) matches its busiest contact-triage day of the stretch (7 triaged). Neither aws-cost-agent, software-analyzer-agent nor gen-purpose-dev ran in this window, continuing the pattern from recent days. chief-of-staff-agent's own run lands as the second-heaviest single run, in line with a normal daily-brief cost.

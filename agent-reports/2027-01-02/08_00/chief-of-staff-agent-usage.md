# Claude usage · Saturday, Jan 2
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.17M fresh, 18 runs (up ~9% from Jan 1's 1.07M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 469.1k | 64.7k | 6.51M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 396.0k | 35.4k | 4.18M | \<synthetic\>, sonnet-5 |
| devx-agent | 2 | 156.3k | 21.6k | 3.14M | opus-5-5 |
| chief-of-staff-agent | 1 | 79.5k | 11.7k | 486.7k | sonnet-5 |
| coo-agent | 2 | 71.5k | 6.2k | 236.1k | sonnet-5 |

Heaviest runs: cpo-agent at 2027-01-02 13:00 UTC (fresh 159.1k, 35 calls); cpo-agent at 2027-01-01 16:00 UTC (fresh 90.8k, 17 calls); devx-agent at 2027-01-01 15:00 UTC (fresh 85.7k, 36 calls).

Notes: cpo-agent overtakes cto-agent as heaviest agent by total this window (469.1k vs 396.0k) despite running fewer times (5 vs 8) — its Jan 2 13:00 run, the window's single heaviest, ran 35 calls triaging a contact and refreshing the #253/#170 evidence at fleet 8. cto-agent's spend stayed almost entirely review overhead: every one of its eight sweeps came back empty (zero PRs open), same pattern as recent days. devx-agent's one substantial run (Jan 1, 15:00) went into filing issue #336's zod-4 migration plan rather than shipping code. coo-agent stayed lightest on two ordinary capacity checks. Neither aws-cost-agent, software-analyzer-agent nor gen-purpose-dev ran in this window, continuing the recent pattern. chief-of-staff-agent's own run (79.5k) is the lightest chief-of-staff run in recent memory, in line with a quiet window to summarize.

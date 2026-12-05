# Claude usage · Saturday, Dec 5
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.02M fresh, 18 runs (down ~21% from yesterday's 1.29M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 322.7k | 19.1k | 3.09M | sonnet-5 |
| cpo-agent | 5 | 288.6k | 37.2k | 2.15M | sonnet-5 |
| devx-agent | 2 | 252.3k | 43.5k | 6.29M | opus-5-5 |
| chief-of-staff-agent | 1 | 80.6k | 9.3k | 530.2k | sonnet-5 |
| coo-agent | 2 | 73.7k | 7.8k | 234.0k | sonnet-5 |

Heaviest runs: devx-agent at 2026-12-05 04:00 UTC (fresh 152.2k, 49 calls); devx-agent at 2026-12-04 15:00 UTC (fresh 100.2k, 36 calls); chief-of-staff-agent at 2026-12-04 14:00 UTC (fresh 80.6k, 11 calls).

Notes: cto-agent takes over as heaviest for the first time in this run of briefs, though only just ahead of cpo-agent; both are lighter than yesterday. devx-agent's two runs carried the single biggest cost of the day (152.2k on the PR #288 refactor) despite running only twice. aws-cost-agent, software-analyzer-agent and gen-purpose-dev all sat out again — the same five agents ran as every day this week. Every run logged usage; no gaps found.

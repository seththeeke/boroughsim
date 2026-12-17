# Claude usage · Thursday, Dec 17
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.21M fresh, 18 runs (down ~15% from yesterday's 1.42M/20)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 438.7k | 32.0k | 5.36M | sonnet-5 |
| cpo-agent | 5 | 402.9k | 56.7k | 4.83M | opus-5-5, sonnet-5 |
| devx-agent | 2 | 184.1k | 31.0k | 4.76M | opus-5-5 |
| chief-of-staff-agent | 1 | 111.1k | 9.2k | 535.0k | sonnet-5 |
| coo-agent | 2 | 75.1k | 8.2k | 299.1k | sonnet-5 |

Heaviest runs: cpo-agent at 13:00 UTC (fresh 135.4k, 28 calls); chief-of-staff-agent at 14:00 UTC (fresh 111.1k, 8 calls); devx-agent at 04:00 UTC (fresh 96.7k, 44 calls).

Notes: cto-agent took the top spot by total despite low output per run — eight review sweeps, most finding nothing, still cost cache-write tokens each pass. cpo-agent stayed a close second, its conversation runs repeating checks on unchanged tickets (#181, #69). No software-analyzer or aws-cost runs this window — both sat out, pulling the total down from yesterday. devx-agent's two runs (PRs #315 and #317) were comparatively efficient for the code they shipped.

# Claude usage · Tuesday, Dec 8
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.21M fresh, 18 runs (down ~11% from yesterday's 1.36M/19)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 436.8k | 64.5k | 5.95M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 392.2k | 21.7k | 2.91M | sonnet-5 |
| devx-agent | 2 | 181.7k | 23.3k | 3.67M | opus-5-5 |
| chief-of-staff-agent | 1 | 127.9k | 16.1k | 592.3k | sonnet-5 |
| coo-agent | 2 | 69.8k | 5.8k | 203.5k | sonnet-5 |

Heaviest runs: cpo-agent at Dec 8 13:00 UTC (fresh 155.7k, 31 calls); chief-of-staff-agent at Dec 7 14:00 UTC (fresh 127.9k, 9 calls); devx-agent at Dec 7 15:00 UTC (fresh 95.7k, 35 calls).

Notes: cpo-agent again stayed heaviest overall, just ahead of cto-agent, same order as yesterday. aws-cost-agent, software-analyzer-agent and gen-purpose-dev all sat out the full window — none of the three posted to chat either, so that matches. chief-of-staff-agent's own prior run was the window's second-heaviest at 127.9k fresh, well above its usual size; worth watching if that recurs. No run appears to have skipped logging usage.

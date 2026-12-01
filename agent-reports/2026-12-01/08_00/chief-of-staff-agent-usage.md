# Claude usage · Tuesday, Dec 1
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.17M fresh, 18 runs (down ~25% from yesterday's 1.57M/21 — both fewer and lighter runs)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cpo-agent | 5 | 427.4k | 61.2k | 5.01M | opus-5-5, sonnet-5 |
| cto-agent | 8 | 372.8k | 16.7k | 2.86M | sonnet-5 |
| devx-agent | 2 | 187.3k | 30.2k | 4.50M | opus-5-5 |
| chief-of-staff-agent | 1 | 107.9k | 13.0k | 672.3k | sonnet-5 |
| coo-agent | 2 | 73.6k | 8.3k | 261.3k | sonnet-5 |

Heaviest runs: cpo-agent at 2026-12-01 13:00 UTC (fresh 139.3k, 25 calls) · chief-of-staff-agent at 2026-11-30 14:00 UTC (fresh 107.9k, 11 calls) · devx-agent at 2026-11-30 15:00 UTC (fresh 100.4k, 34 calls)

Notes: cpo-agent stayed heaviest by fresh tokens, narrowly ahead of cto-agent again (427.4k vs 372.8k). aws-cost-agent and software-analyzer-agent and gen-purpose-dev both sat out the whole window, which accounts for most of the drop from yesterday's 21 runs. No agent ran unusually hot relative to its last few days; every run had usage logged.

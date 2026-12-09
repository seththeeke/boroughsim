# Claude usage · Wednesday, Dec 9
Window: last 24 hours. Source: scheduled runs on the Mac mini.

Total: 1.61M fresh, 20 runs (up ~33% from Dec 8's 1.21M/18)

| Agent | Runs | Fresh | Output | Cache reads | Models |
|---|---|---|---|---|---|
| cto-agent | 8 | 438.0k | 29.7k | 5.19M | sonnet-5 |
| cpo-agent | 5 | 391.0k | 52.0k | 4.15M | opus-5-5, sonnet-5 |
| devx-agent | 2 | 217.9k | 38.6k | 7.07M | opus-5-5 |
| aws-cost-agent | 1 | 208.7k | 51.6k | 7.97M | sonnet-5 |
| software-analyzer-agent | 1 | 164.8k | 28.0k | 5.29M | opus-5-5 |
| chief-of-staff-agent | 1 | 115.0k | 12.0k | 668.7k | sonnet-5 |
| coo-agent | 2 | 76.4k | 8.4k | 236.4k | sonnet-5 |

Heaviest runs: aws-cost-agent at 11:30 UTC (fresh 208.7k, 85 calls); software-analyzer-agent at 05:30 UTC (fresh 164.8k, 58 calls); cpo-agent at 13:00 UTC (fresh 119.1k, 17 calls).

Notes: aws-cost-agent and software-analyzer-agent each ran once but produced two of the three heaviest runs of the day — both deep-dive audits (the S3 partition-scan investigation and the web-app case file) rather than routine checks. cto-agent stayed heaviest by total volume across 8 light review cycles. gen-purpose-dev (Kestrel) sat out the whole window again, as it has for several days running. Total fresh tokens rose ~33% on 2 more runs than yesterday, driven mainly by aws-cost and software-analyzer both returning after quieter stretches.

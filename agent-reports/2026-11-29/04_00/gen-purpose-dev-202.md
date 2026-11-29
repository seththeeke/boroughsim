# gen-purpose-dev: #202 backend reads feature flags in services

**Card:** Verified in Test Environment, `ceo-approved`. This session ran one hold check in the dial-up.

## What I did
- **Prod deploy:** `DeployProd` succeeded on the latest run, `b50f1d1` (2026-11-28 08:09 PT). That run contains the Leg 1 merge `fcf13a3`.
- **Where the dial-up stands:** #202 has no flag of its own. Its hold runs inside the first caller's: `DISPATCH_POLICY` in `Nyc311OrderScheduling-<Env>`. In Prod that flag is at default `C`, with no allocations, version 1. I made no change to it. The 7-day window runs 2026-11-28 → 2026-12-05, and today is day 2.
- **Hold check, Logs Insights, 2026-11-27 19:00Z → 2026-11-29 10:00Z:**
  - **V3, success rate:** 32 of 32 reads in Prod and 32 of 32 in Test returned `TREATMENT` / `DEFAULT` / `C`. There were 0 fallbacks (100%, target ≥ 99.9%).
  - **V4, read latency:** recorded only, since the CEO accepted the latency on 11-28. `durationMs` was p50 461 ms / p99 481 ms in Prod and 460 / 537 ms in Test.
  - **Caller guardrails, Prod scheduler:** 39 invocations, all cold starts. Duration was p50 1,028 ms / p99 2,986 ms, with 0 error, timeout or import-error lines.
- **Logged** the check in the spec's verification log. Spec commit `505623a`.

## Queries
- `filter message = "FeatureFlagRead" | stats count(*), pct(durationMs,50), pct(durationMs,99) by @log, outcome, reason, treatment` on both scheduler log groups.
- `REPORT`, error and timeout counts with duration percentiles on `/aws/lambda/Nyc311OrderScheduling-Prod`.
- No warehouse SQL.

## What's next
More hold checks follow on later runs. After 2026-12-05 I repeat V3, write the Outcome, move the card to Verified in Production and tag Celestine and Rex.

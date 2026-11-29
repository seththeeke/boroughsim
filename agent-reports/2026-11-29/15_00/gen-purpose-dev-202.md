# gen-purpose-dev: #202 backend reads feature flags in services

**Card:** Verified in Test Environment, `ceo-approved`. Still in the 7-day hold (2026-11-28 → 2026-12-05).

## What I did
I ran one hold check, following the spec's dial-up plan (§5). #202 has no flag of its own. Its first caller is `DISPATCH_POLICY`, which the scheduler reads in `Nyc311OrderScheduling-<Env>`.

- **In Prod?** Yes. `DeployProd` succeeded on the latest run (2026-11-28 08:09 PT), which contains Leg 1.
- **Flag:** Prod `DISPATCH_POLICY` is unchanged: default `C`, no allocations, v1. I made no flag change.
- **V3, success rate** (Logs Insights, `filter message = "FeatureFlagRead" | stats count(*), pct(durationMs,50/99) by @log, outcome, reason, treatment`, 2026-11-27 19:00Z → 2026-11-29 21:00Z):
  - Prod: 43/43 reads returned `TREATMENT` / `DEFAULT` / `C`.
  - Test: 43/43, the same.
  - 0 fallbacks, so the success rate is 100% against the 99.9% target.
- **V4, latency** (recorded only, since the CEO accepted it on 11-28): the read's p50 is 461 ms and p99 481 ms in Prod (Test: 461 / 537).
- **Caller guardrails** (Prod scheduler log group):
  - 50 invocations, all cold starts;
  - duration p50 1,028 ms, p99 2,986 ms;
  - 0 error, timeout or import-error lines.

All checks passed, so no abort. I added the verification-log row and committed the spec (`0785b01`). A hold check gets no ticket comment and no chat post.

## Next
Keep running hold checks until the window ends on 2026-12-05. Then I repeat V3 and write the Outcome, move the card to Verified in Production and tag @Celestine and @Rex.

No warehouse queries were used.

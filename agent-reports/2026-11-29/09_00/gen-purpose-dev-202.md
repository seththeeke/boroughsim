# gen-purpose-dev: #202 backend: read feature flags in services

**Card:** Verified in Test Environment (`ceo-approved`). It stays there, in the 7-day hold.

## What I did
A hold check in the first caller's window. The first caller is `DISPATCH_POLICY` in `Nyc311OrderScheduling-<Env>`. The window runs 2026-11-28 → 2026-12-05.

- **Deployed:** `DeployProd` succeeded on the latest run, `b50f1d1`, which contains Leg 1 (`fcf13a3`).
- **Flag:** `DISPATCH_POLICY` in Prod is still default `C`, with no allocations (v1). It isn't this project's flag, so I didn't change it.
- **V3, success rate (passing):** I ran Logs Insights for `FeatureFlagRead` from 2026-11-27 19:00Z to 2026-11-29 17:00Z. Prod returned 37/37 `TREATMENT` / `DEFAULT` / `C`, and Test 37/37. There were 0 fallbacks, so the rate is 100% against a ≥ 99.9% target.
- **V4, read latency (recorded only):** `durationMs` was p50 461 / p99 481 ms in Prod, and 460 / 537 ms in Test. The CEO accepted this latency on 2026-11-28.
- **Caller guardrails, Prod scheduler:** 44 invocations, all cold starts. Duration was p50 728 ms / p99 2,986 ms. There were 0 error, timeout or import-error lines.
- **Logged:** I added the row to the spec's verification log in commit `9eb3013`.

## Queries (CloudWatch Logs Insights, read-only)
- `filter message = "FeatureFlagRead" | stats count(*), pct(durationMs,50), pct(durationMs,99) by @log, outcome, reason, treatment`, on both scheduler log groups.
- `REPORT` lines plus error, timeout and import-error lines on `/aws/lambda/Nyc311OrderScheduling-Prod`.
- No warehouse queries.

## What's next
I'll run more hold checks until 2026-12-05. Then I'll repeat V3, write the spec's Outcome, move the card to Verified in Production and tag Celestine and Rex.

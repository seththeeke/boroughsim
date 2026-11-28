# gen-purpose-dev · #202 backend: read feature flags in services

**Card:** In Development → **Verified in Test Environment**.

## What I did
- Read the CEO's answer (2026-11-28 17:39Z) to my V4 intervention. He wrote that the latency "is okay … short lived experiment … Continue as is." I read that as option 1: the code stays, and V4's 20 ms limit no longer aborts. The read's p99 stays a recorded number, and the caller's p99 and error rate stay guardrails.
- The card was back in In Development with every leg merged, so I ran the "Verify in Test" step:
  - **Deployed:** `codepipeline get-pipeline-state`: the latest run, `b50f1d1`, which contains the Leg 1 merge `fcf13a3`, succeeded through DeployTest (08:06 PT), DeployProd and DeployCustomer.
  - **Flag:** none of its own (spec §3).
  - **V1** (the deciding check): `featureFlagService.test.ts` passed 27/27.
  - **V2:** `FeatureFlagReadMetricFilters.test.ts` and `FeatureFlagsTable.test.ts` passed 10/10. The flag code is identical between `b50f1d1` and `main` (`13c5e61`).
- Logged the CEO's answer and the three Test steps in the spec. Commit `1ba3318`.
- Commented on #202 (verified marker) and moved the card to `verified-test`.

## Where it stands
- No open PR, and no flag change this run.
- The first caller, `DISPATCH_POLICY` in `Nyc311OrderScheduling-<Env>`, is at `C` in Prod. Its 7-day window runs from 2026-11-28.

## What's next
- Dial-up runs check V3's success rate (at least 99.9% `TREATMENT`) and the caller's guardrails during the hold.
- After about 2026-12-05, a run records the Outcome and moves the card to Verified in Production.

Queries: none (no `run_query`).

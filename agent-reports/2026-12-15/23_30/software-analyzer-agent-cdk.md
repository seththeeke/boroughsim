---
package: cdk
score: 54
previous: 60
---
# cdk · 54/100

| Audit | Score |
|---|---|
| Complexity | 16/20 |
| Pattern sprawl | 6/15 |
| Consistency | 9/15 |
| Divergence and duplication | 4/15 |
| Code smells | 9/15 |
| AI-friendliness | 10/20 |

**Verdict:** The three tickets from the last audit were fixed and the fixes still hold. Lambda setup is shared, the health list is derived from the stack, and the event-type literals are checked by a test. What remains is wiring kept by hand: stack names, warehouse tables and alarms are typed out repeatedly and have drifted, and the main stack file's comments still describe the system as it was months ago. Lint and typecheck are both clean.

## Findings
1. **Stack names typed in 4 places; the deny policy misses the Team Chat stacks** (Duplication): `pipeline/Nyc311AppStage.ts:10-18`, `bin/app.ts:11-12`, `pipeline/Nyc311PipelineStack.ts:239,446-450`, `customer/customerConfig.ts:11`. The `DenyDirectCloudFormationMutation` list omits `Nyc311TeamChat-Test/-Prod`, and `tests/pipeline/Nyc311PipelineStack.test.ts:290-308` asserts that omission. A new stack is silently left uncovered. [#312](https://github.com/seththeeke/boroughsim/issues/312)
2. **11 comments describe code that no longer exists** (Smells): for example `stack/Nyc311Stack.ts:399` ("three Firehoses"; there are 8), `:507` (three API Lambdas; there is 1), `:537` ("only" state machine, "in parallel"; there are 2, run serially), `step-function/Nyc311WarehouseRebuildStateMachine.ts:37` (contradicts its own `:58`), `pipeline/Nyc311PipelineStack.ts:360` (sits above the wrong construct). Readers learn the wiring from this file. [#313](https://github.com/seththeeke/boroughsim/issues/313)
3. **8 copy-pasted Firehose blocks, keyed by untyped strings** (Duplication): `Nyc311Stack.ts:417-498`; `warehouse/Nyc311WarehouseCatalog.ts:37` is `Record<string, CfnTable>`; the table list is restated in the rebuild Lambda and the state machine, and the test hard-codes the count `8`. A new table takes four edits, and nothing links the schema list to the Firehoses. [#314](https://github.com/seththeeke/boroughsim/issues/314)
4. **A second Lambda base survived #218** (Duplication): `teamChat/TeamChatFunction.ts:25-47` copies `lambda/Nyc311Function.ts:40-65`, with tracing forced on and `BACKEND_ROOT` redefined (`:10`). Evidence added to [#218](https://github.com/seththeeke/boroughsim/issues/218).
5. **Alarms built 3 ways, with 6 separate email topics** (Sprawl): `lambda/Nyc311OrderPipelineAlarms.ts:92-145` has four identical DLQ alarms; `Nyc311PollerSchedule.ts:68-86` and `Nyc311OrderSchedulingSchedule.ts:57-70` ("Mirrors … exactly") inline theirs; `teamChat/TeamChatAlarms.ts:42` loops. Six topics each subscribe the same address.
6. **Test helpers copied per file** (Sprawl): `statementsOf` 5x, `actionsOf` 7x with 2 signatures, `envKeysOf` 4x, alongside two `*TestSupport.ts` files; 29 tests cast `PolicyDocument` inline.
7. **`lambda/` holds 19 non-Lambda files** (Consistency/AI): topics, queues, schedules and alarms, against CLAUDE.md §5.3's "one construct per Lambda". The `Nyc311DataApiLambda` bundle sits in `warehouse/` instead.
8. **Two constructors too long to hold in one's head** (Complexity): `Nyc311Stack` constructor `:149-733` (585 lines, 740-line file); `Nyc311PipelineStack` constructor `:81-455`, with Synth as one joined shell string using background jobs.

## Since last time
Down 6, from 60. Code that changed: #217-219 removed the Lambda-setup copies and two hand-kept lists, which helps. Judgment that changed: duplication went from 5 to 4 and AI-friendliness from 14 to 10, because the stack-name drift, the Firehose copies and the stale comments existed on 11-10 but I only logged them as leads then. Now that #217 and #219 have shown that hand-kept lists here really do drift, I score them as findings.

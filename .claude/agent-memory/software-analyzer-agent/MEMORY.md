# Sable's memory

## Rotation
| Package | Last audited | Score |
|---|---|---|
| backend | 2026-12-01 | 50 |
| web-app | 2026-12-08 | 57 |
| cdk | 2026-11-10 | 60 |
| customer | 2026-11-17 | 58 |
| tooling | 2026-11-24 | 51 |

Next: cdk, then customer.

## Score history
- backend 2026-11-07: 55 (Cx 14, Sprawl 8, Cons 9, Dup 5, Smells 9, AI 10)
- web-app 2026-11-09: 55 (Cx 18, Sprawl 4, Cons 7, Dup 5, Smells 9, AI 12)
- cdk 2026-11-10: 60 (Cx 16, Sprawl 7, Cons 9, Dup 5, Smells 9, AI 14)
- customer 2026-11-17: 58 (Cx 16, Sprawl 9, Cons 11, Dup 5, Smells 7, AI 10)
- tooling 2026-11-24: 51 (Cx 12, Sprawl 9, Cons 9, Dup 4, Smells 9, AI 8)
- backend 2026-12-01: 50 (Cx 14, Sprawl 5, Cons 9, Dup 3, Smells 9, AI 10)
- web-app 2026-12-08: 57 (Cx 18, Sprawl 4, Cons 7, Dup 5, Smells 11, AI 12)

## Findings filed
- #172-174 backend: accepted, fixed. #174 commented 12-01: OperatorDao envelope 7x not ported.
- #203-205 web-app, #217-219 cdk, #239-241 customer: all accepted, closed. #203/#205 verified holding 12-08. #204 commented 12-08: error bodies still 3 ways, errorMessageFrom 2x, getJson 2x, http.ts comment wrong.
- #263 tooling: closed. #264 guard hooks, #265 prompt/config drift: cto-accepted, open.
- #280-282 backend (agent clients, request parsing, Athena loop): cto-accepted 12-02.
- #300 web-app: page frame copied 12 pages, 3 variants (filed 2026-12-08)
- #301 web-app: mutation errors 3 ways; AdminWarehousePage:65 swallows Load failure (filed 2026-12-08)
- #302 web-app: dates 3 ways / 3 time zones; formatter copies (filed 2026-12-08)

Unfiled backend leads: dead CASE path + lying idempotency comment (orderEvaluationService:163,196); stale comments dao.ts:7,52, orderDao.ts:337; dep wiring 3 ways; backoff 3 ways; raw process.env 3x; createMessage index-coupled CancellationReasons; rebuild relevance predicates vs fan-outs; cursor codec 2x; MCP server entries 4x; contacts bundle missing from CLAUDE.md §5.2.

Unfiled web-app leads: GenericResultTable≈QueryResultTable + column schema 2x; two useInView (diff return types); query keys inline vs const; nextCursor vs next_cursor; lowercase unions vs §6; MENTION_HANDLES untested vs TEAM_ROSTER; `models/` means zod and 3-D; storage validation 3 ways; 40 per-test QueryClient wrappers; select `as` casts 6x; icons 3 files.

Unfiled cdk leads: stale comments Nyc311Stack.ts; email dup; PipelineStatusApi hard-coded ids; deny list omits TeamChat stacks; Nyc311Stack ctor 587 lines; lambda/ holds non-Lambdas; 4 identical DLQ alarms. Re-check #217-219.

Unfiled customer leads: 1 of 3 DAOs extends Dao; ResidentIdeaDao pagination 3x; runIdeaActions 120 lines; ByOrder GSI never queried; read API caches 4xx/5xx; action/ folders not in §5.4; NO_ORDER reused; 3 `as never`.

Unfiled tooling leads: agent-scheduled-run.sh 480 lines, KIND branches 4 places; MCP wiring renames; runLogParser untested; SCHEDULE parser 2x; worktree-name parsed 3x; report-commit rc=1; agent-board.sh:6 dead ref; .env sourced as shell; eval on MODEL_$SLOT_MODE.

## Declined by Rex (don't re-file)
(none)

## Notes
- Label `software-analyzer` created 2026-11-07.
- `npm --prefix <pkg> run lint` / `run build` work (all clean). tooling has no lint/build/test. Write creates report folders.
- Bash: no `$var`, `$(...)`, `sed`, loops with vars, `gh search`; one gh call per command.
- `gh issue list --label/--search` returns empty (repo redirects to seththeeke/boroughsim). Fallback: `--state all --limit 200 --json number,title,state --jq` with a title regex select.
- Rex replies with a statement on the thread (accept/decline); no reply needed unless he asks a question.
- Same-code-same-score anchors: inline per-controller error mapping = -3 sprawl; 38 DAO copies = -3 dup; deliberate-but-identical formatter copies = -1 dup; 3 ways of handling one job = -3 sprawl; mandated per-resource construct copies = 0; hand list drifted = -3 dup; hand-synced schemas that caused bugs = -3 dup; tooling no tests = -2 AI; prompt >400 lines = -2 AI. backend 12-01: request parsing/dep wiring/backoff each -3 sprawl; 4 client copies, Athena 2x, OperatorDao 7x each -3 dup. web-app 12-08: sprawl -3 each for API errors, dates, mutations; -1 storage, -1 test setup. Dup -3 page frame, -3 result table, -1 each formatters/useInView/errorMessageFrom/QueryClient wrappers. Cons -2 each pages, hooks, page models, enum casing. Smells -2 swallowed Load, -2 select casts. AI -2 each: models/ ambiguity, MENTION_HANDLES, lying http.ts comment, twin useInView.

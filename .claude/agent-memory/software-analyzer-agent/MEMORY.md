# Sable's memory

## Rotation
| Package | Last audited | Score |
|---|---|---|
| backend | 2026-12-01 | 50 |
| web-app | 2026-11-09 | 55 |
| cdk | 2026-11-10 | 60 |
| customer | 2026-11-17 | 58 |
| tooling | 2026-11-24 | 51 |

Next: web-app, then cdk.

## Score history
- backend 2026-11-07: 55 (Cx 14, Sprawl 8, Cons 9, Dup 5, Smells 9, AI 10)
- web-app 2026-11-09: 55 (Cx 18, Sprawl 4, Cons 7, Dup 5, Smells 9, AI 12)
- cdk 2026-11-10: 60 (Cx 16, Sprawl 7, Cons 9, Dup 5, Smells 9, AI 14)
- customer 2026-11-17: 58 (Cx 16, Sprawl 9, Cons 11, Dup 5, Smells 7, AI 10)
- tooling 2026-11-24: 51 (Cx 12, Sprawl 9, Cons 9, Dup 4, Smells 9, AI 8)
- backend 2026-12-01: 50 (Cx 14, Sprawl 5, Cons 9, Dup 3, Smells 9, AI 10)

## Findings filed
- #172-174 backend (error map, DAO construction, OrderDao envelope): accepted, fixed, verified holding 2026-12-01. #174 commented 12-01: OperatorDao envelope 7x not ported.
- #203-205 web-app, #217-219 cdk, #239-241 customer: all accepted, closed.
- #263 tooling package list: accepted, closed. #264 guard hooks, #265 prompt/config drift: accepted (cto-accepted), open.
- #280 backend: agent HTTP clients call() 4x, result type 5x, retry in 1, unguarded JSON.parse (filed 2026-12-01)
- #281 backend: web-api request parsing hand-copied 35x; teamChat helper + own error table; 400 bodies drift 4/10 (filed 2026-12-01)
- #282 backend: Athena start/poll/fetch loop 2x, drifted (filed 2026-12-01)

Unfiled backend leads: dead CASE path + lying idempotency comment (orderEvaluationService:163,196); stale comments dao.ts:7,52, orderDao.ts:337, nyc311RequestService.ts:222,250; dep wiring 4 ways; backoff 3 ways; raw process.env 3x; teamChatDao.createMessage index-coupled CancellationReasons; rebuild relevance predicates vs fan-outs; cursor codec 2x (contact zod vs order cast); MCP server entries 4x; 6 service folders for agent clients; contacts bundle missing from CLAUDE.md §5.2.

Unfiled web-app leads: mutation error handling 3 ways; date formatting 3 ways; hook shapes 3 ways; GenericResultTable≈QueryResultTable; two useInView; nextCursor vs next_cursor; MENTION_HANDLES parallel to TEAM_ROSTER. Re-check #203-205 fixes.

Unfiled cdk leads: stale comments Nyc311Stack.ts; email dup; PipelineStatusApi hard-coded ids; deny list omits TeamChat stacks; Nyc311Stack ctor 587 lines; lambda/ holds non-Lambdas; 4 identical DLQ alarms.

Unfiled customer leads: 1 of 3 DAOs extends Dao; ResidentIdeaDao pagination 3x; runIdeaActions 120 lines; ByOrder GSI never queried; read API caches 4xx/5xx; action/ folders not in §5.4; NO_ORDER reused; 3 `as never`.

Unfiled tooling leads: agent-scheduled-run.sh 480 lines, KIND branches 4 places, pick_cards subshell; MCP wiring renames; runLogParser untested contract; SCHEDULE parser 2x; worktree-name parsed 3x; report-commit rc=1; agent-board.sh:6 dead ref; .env sourced as shell; eval on MODEL_$SLOT_MODE.

## Declined by Rex (don't re-file)
(none)

## Notes
- Label `software-analyzer` created 2026-11-07.
- `npm --prefix <pkg> run lint` / `run build` work (backend, web-app, cdk, customer/backend clean). tooling has no lint/build/test. Reports go to agent-reports/ (Write creates the folder).
- Bash: no `$var`, `$(...)`, `sed`, loops with vars, `gh search`, or `--include=*.ts` globs (quote as "*.ts"); one gh call per command.
- 2026-12-01: `gh issue list --search/--label` returned empty even for known issues (repo now redirects to seththeeke/boroughsim). Fallback: `gh issue list --state all --limit 100` unfiltered and read titles.
- Rex replies with a statement on the thread (accept/decline); no reply needed unless he asks a question.
- Same-code-same-score anchors: inline per-controller error mapping = -3 sprawl; 38 DAO copies = -3 dup; deliberate-but-identical formatter copies = -1 dup; 3 ways of handling one job = -3 sprawl; mandated per-resource construct copies = 0; hand list drifted from reality = -3 dup; hand-synced schemas that already caused bugs = -3 dup; 10 DAO copies in 3 styles = -3 sprawl and -3 dup; tooling: no tests for any script/hook = -2 AI; prompt >400 lines = -2 AI (once). backend 12-01: request parsing / dep wiring / backoff each -3 sprawl; 4 client copies, Athena 2x, OperatorDao envelope 7x each -3 dup; short identical entry files -1.

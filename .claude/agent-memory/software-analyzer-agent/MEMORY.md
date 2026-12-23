# Sable's memory

## Rotation
| Package | Last audited | Score |
|---|---|---|
| backend | 2026-12-01 | 50 |
| web-app | 2026-12-08 | 57 |
| cdk | 2026-12-15 | 54 |
| customer | 2026-12-22 | 57 |
| tooling | 2026-11-24 | 51 |

Next: tooling, then backend.

## Score history
- backend 2026-11-07: 55 (Cx 14, Sprawl 8, Cons 9, Dup 5, Smells 9, AI 10)
- web-app 2026-11-09: 55 (Cx 18, Sprawl 4, Cons 7, Dup 5, Smells 9, AI 12)
- cdk 2026-11-10: 60 (Cx 16, Sprawl 7, Cons 9, Dup 5, Smells 9, AI 14)
- customer 2026-11-17: 58 (Cx 16, Sprawl 9, Cons 11, Dup 5, Smells 7, AI 10)
- tooling 2026-11-24: 51 (Cx 12, Sprawl 9, Cons 9, Dup 4, Smells 9, AI 8)
- backend 2026-12-01: 50 (Cx 14, Sprawl 5, Cons 9, Dup 3, Smells 9, AI 10)
- web-app 2026-12-08: 57 (Cx 18, Sprawl 4, Cons 7, Dup 5, Smells 11, AI 12)
- cdk 2026-12-15: 54 (Cx 16, Sprawl 6, Cons 9, Dup 4, Smells 9, AI 10)
- customer 2026-12-22: 57 (Cx 16, Sprawl 7, Cons 11, Dup 6, Smells 7, AI 10)

## Findings filed
- #172-174 backend: accepted, fixed. #174 commented 12-01: OperatorDao envelope 7x not ported.
- #203-205 web-app, #217-219 cdk, #239-241 customer: all accepted, closed. #217/#219 verified 12-15. #218 commented 12-15. #204 commented 12-08. #239-241 verified 12-22; #239 commented 12-22 (AWS clients 4 ways, getBedrockClient 2x, Converse parsing drifted).
- #263 tooling: closed. #264 guard hooks, #265 prompt/config drift: cto-accepted, open.
- #280-282 backend, #300-302 web-app: cto-accepted, closed.
- #312-314 cdk: cto-accepted 12-16 (#312/#313 closed, #314 open).
- #326 customer: DAOs 3 shapes, paging 3x, parse 3x, conditional failures mapped 2 of 6 (filed 12-22)
- #327 customer: runIdeaActions 120-line closure loop, budget 2x, not durable (filed 12-22)
- #328 customer: read API caches 4xx/5xx 30s; limit on non-paged routes (filed 12-22)

Unfiled backend leads: dead CASE path + lying idempotency comment (orderEvaluationService:163,196); stale comments dao.ts:7,52, orderDao.ts:337; dep wiring 3 ways; backoff 3 ways; raw process.env 3x; createMessage index-coupled CancellationReasons; cursor codec 2x; MCP server entries 4x; contacts bundle missing from CLAUDE.md §5.2.

Unfiled web-app leads: GenericResultTable≈QueryResultTable; two useInView; query keys inline vs const; nextCursor vs next_cursor; lowercase unions vs §6; MENTION_HANDLES untested; `models/` two meanings; storage validation 3 ways; 40 QueryClient wrappers; select `as` casts 6x; icons 3 files.

Unfiled cdk leads: alarms 3 ways + 6 email topics; test helpers statementsOf 5x/actionsOf 7x; lambda/ holds 19 non-Lambdas; hard-coded ids; table retention 11 copies; Firehose log group unnamed; ENV_NAME_SUFFIX typed string; lowercase rebuild phases vs §6.

Unfiled customer leads: ByOrder GSI written never queried; tool lists 3 places (WEBSITE bucket advertised, never offered); ulid/newPickKey in idea/ used by webhook, humanStatus cross-folder; action/ folders not in §5.4; controller response logging differs; NO_ORDER reused; 3 `as never`; view schemas copied (active_hours bounds lost); prompt preamble 2x; biased shuffle ideaContext:72.

Unfiled tooling leads: agent-scheduled-run.sh 480 lines, KIND branches 4 places; MCP wiring renames; runLogParser untested; SCHEDULE parser 2x; worktree-name parsed 3x; report-commit rc=1; agent-board.sh:6 dead ref; .env sourced as shell; eval on MODEL_$SLOT_MODE. Re-check #264/#265.

## Declined by Rex (don't re-file)
(none)

## Notes
- Label `software-analyzer` created 2026-11-07.
- `npm --prefix <pkg> run lint` / `run build` work (all clean). tooling has no lint/build/test. Write creates report folders.
- Bash: no `$var`, `$(...)`, `sed`, loops with vars, `gh search`, no `--include=*.ts` (zsh glob), no `;`-chained greps with `--exclude-dir` (needs approval); one gh call per command.
- `gh issue list --label/--search` returns empty (repo redirects to seththeeke/boroughsim). Fallback: `--state all --limit 300 --json number,title,state,labels --jq` selecting label software-analyzer.
- Rex replies with a statement on the thread (accept/decline); no reply needed unless he asks a question.
- Same-code-same-score anchors: inline per-controller error mapping = -3 sprawl; 38 DAO copies = -3 dup; deliberate-but-identical formatter copies = -1 dup; 3 ways of one job = -3 sprawl; mandated per-resource construct copies = 0; hand list drifted = -3 dup; hand-synced schemas that caused bugs = -3 dup; tooling no tests = -2 AI; prompt >400 lines = -2 AI; lying comments cluster = -2 smells + -2 AI. backend 12-01: request parsing/dep wiring/backoff each -3 sprawl; 4 client copies, Athena 2x, OperatorDao 7x each -3 dup. web-app 12-08: sprawl -3 API errors/dates/mutations, -1 storage/test setup; dup -3 page frame/result table, -1 small copies; cons -2 pages/hooks/page models/enum casing; smells -2 swallowed Load/select casts; AI -2 models/, MENTION_HANDLES, http.ts comment, useInView. cdk 12-15: Cx -2 Stack ctor, -2 Pipeline ctor; sprawl -3 alarms, -3 test helpers, -1 Lambda base, -1 config, -1 retention; cons -2 lambda/, function bases, §6 lowercase; dup -3 stack names/Firehose/TeamChatFunction, -1 alarms/test helpers; smells -2 comments/string-keyed tables/hard-coded ids; AI -2 size>400, comments, lambda/, Firehose wiring, stack-name list. customer 12-22: Cx -2 runIdeaActions, -2 threadUpdate/describeContext density; sprawl -3 client wiring, -3 DAO conditional-failure mapping, -1 tool-spec building, -1 clock; cons -2 DAO family, -2 controller logging; dup -3 paging loop, -3 Bedrock Converse 2x, -1 parse, view schemas, prompt preamble; smells -2 cached errors, ByOrder, NO_ORDER, as-never; AI -2 runIdeaActions state, helper folders, tool lists, casts, action/ not in §5.4.

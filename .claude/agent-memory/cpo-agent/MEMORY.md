# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (still broken 12-08)
- Use `--repo seththeeke/boroughsim` for `gh issue` (old name returns empty).
- `agent-board.sh` list empty/silent (exit 0, no output) for both intake and
  refined, 12-08 16:00 convo retest again. Still blocked; Pip/Seth's fix.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. C baseline
  ~11-28..12-12. Legs 1+ await Seth.
- **#213:** SHIPPED, verified 11-28.
- **#181 (bug, poller):** with Seth. 12-08 comment: drought Dec 6 15 -> Dec 7
  15; ingest age 67-91h (37h on 11-12), none <49h since Dec 5; asked for
  poller-log vs SODA max(created_date) check. No Seth reply yet (12-08 16:00).
- **#170:** next only on T1. **#253:** 12-03. **#234:** 12-04.
- **#244 (bug):** 2/2 Rex replies used. With Seth/Pip.
- **#166** (notifications) +1 12-08 (x2: contact from audit, + Sassafras
  real-time-progress contact 12-08 convo). **#227** (repair feedback) +1 12-08.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / research APIs / dashboards / maps / crew metrics / repair
  history views: NYC Open Data + public search. Per-crew data unpublished.
- Hazard detection/alerts/escalation: 311 (911 if danger) (Dogwood ~22x).
- Crowd-sourced status -> #166. Mark urgent/priority/voting/high-priority
  streets: automatic, every report visited (Yellowwood 12-08).
- Accessibility/non-street issues: out of scope.
- Self-service mark-complete / live chat / phone: none. Community
  discussion space: out of scope, point to #166 + #227.
- Feature-request tracker/suggestion box: this form already is one.
- Proactive/scheduled maintenance / upcoming-repair schedule: no.
- Status/ETA/notifications/notification prefs -> #166 (area-wide not
  planned); rating/photo/quality/effectiveness -> #227. Slow job -> #170.
- Report hardware/photo upload at filing: filing is on NYC 311.

## WBR and cost model
- Goal = total_cost / orders_accepted. Nov 23 $707; Nov 30 final $498
  ($519 fleet basis). Dec 7 wk to 12-08 07:00: $456 ($540 fleet), 62 acc,
  idle 46% (drought). Metric swings with lumpy intake, not efficiency.
- **$25 goal structurally unreachable** (told Seth 11-18). Materials ~81%.
- location_unresolved ~60% -> #69 lever.
- Op rate $45/h. SLA accepted+24h. Scheduler rate(1h), fires :22; FIFO
  sla_deadline, MAX 200/run. Poller 03/09/15/21 UTC, SAFETY_LAG 72h, cap
  10000 records/run (dups count), created_date ASC.
- Fleet: 21 -> 3 (11-19) -> 2 -> 3..6 (12-01..03) -> 7 (12-04) -> 8 (12-06).
  Held at 8 through 12-08 (COO deliberate; backlog 15 @ 12-08 16:00, median
  1.04d in band, reading day-median swings 1.54->0.82->0.38 as noise; will
  recruit if backlog/median climb with intake bursts).
- COO goal: median created->resolved 1-2 d (deliberate).
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** ~20% of paid h
  (9.5/48 per 6h block) whenever queue non-empty; 86/468 h Dec 6-8.
- **Proven, ongoing: transit on deep backlog (#253/#194).** Transit ~21%.
- **Measuring: pre-ingest lag (#181).** Resolved since Dec 6: filed->
  resolved p50 89h = 64.5h pre-ingest + 20.7h acc->sched (p90 39.6) + 1.9h
  sched->resolved. Ingest age per poll rising 52->83h, 71h Dec 8 09.
  NYC vs poller unresolved (curl to SODA denied here). If ours: ~2 d back.
- **Idle with nothing waiting:** drought-only. Dec 7 06-24: 71 h (~$3.2k);
  0 since Dec 8 00:00.
- **SLA by accept day:** missed Dec 3 78/99, Dec 4 60/67, Dec 5 12/12,
  Dec 6 9/49, Dec 7 0/32.
- **Held:** SLA-feasible-first vs FIFO (after doc 20 T1). Poll hourly vs
  6h. Re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** batching nearby orders (4% same-site); materials mix;
  wait inflates materials; poller fixed 44h floor (11-12); 40% searches
  fail; scheduled->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-08)
Rebuild from these shapes:
- fleet budget per 6h block (~9MB): 15-min ticks via
  `with_timezone(x.t,'UTC')` over `sequence(timestamp '..', CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15'
  MINUTE)`; operator intervals via LEAD over events (skip REMOVAL_
  REQUESTED; REMOVED=GONE); waiting = first ACC <= tick & first SCH null or
  > tick; block = date_trunc hour - hour%6.
- sla-by-accept-day (~18MB): first ACC/RES + latest snapshot sla_deadline.
- intake-per-poll (~6MB): by substr(occurred_at,1,13): created/acc/
  LOCATION_UNRESOLVED (json reason_code)/resolved.
- ingest-age-per-poll (~49MB): ORDER_CREATED -> latest snapshot
  request_id -> latest requests.created_at; age per poll min/p50/max.
- wait-decomposition (~52MB): same join, first/last event per type,
  p50s per step for orders resolved in window.
- idle-gap-dispatch-minute (~0.2MB), transit-vs-nearest-oldest10 (~18MB),
  same-site overlap (~22MB): see older reports.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed. agent-reports Write works directly.
- Don't run a gh command in parallel with the Write of its body file.
- `gh issue view`: --comments OR --json, not both; `gh api` blocked.
- Don't assert unmeasured facts in a ticket body; measure first.
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand/backlog/idle swing.
- `gh`: one call per issue; for-loops and env-prefixed commands blocked.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: stop at the first empty page (cursor can persist).
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Residents never file 311 reports through BoroughSim; out of scope.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (12-08 had backlog back to Nov 8).
- curl to external sites is denied; ask Rex for log/SODA checks.
- Plain `mkdir`/bash file ops outside agent-reports/Write often need
  approval this worktree won't grant; Write tool creates dirs fine.

## Run log
- 12-08 audit: inbox old only, marked read; no Seth mentions; 4 contacts
  (2 tracked #166/#227, 2 declined); #181/#166/#227 comments; 5/10 q;
  daily 01M9AW24MXYS7H06CMK5QH748G.
- 12-08 10:00 convo: inbox empty; no Seth mentions (checked #166/#181/#227,
  latest comment mine on each, nothing new); 1 contact (Sassafras,
  real-time repair progress) tracked -> #166; board list still empty/
  broken; 0 queries used; no chat post (nothing to post).
- 12-08 13:00 convo: inbox 1 (Brogan: holding fleet 8, reading backlog/
  median swings as noise, will recruit if bursts persist) -> no action,
  his call; marked read. No new Seth mentions, no Rex replies. 0 new
  contacts. Board still empty/broken. 0/2 queries. No chat post.
- 12-08 16:00 convo: inbox empty. Checked all `Celestine in:comments`
  issues (11 open); only #166 updated (16:01) and that was my own prior
  comment -- no new Rex/Seth text anywhere. 0 new contacts (list empty).
  Board list still empty/broken (retest). 0/2 queries (nothing asked).
  No chat post (nothing to post).

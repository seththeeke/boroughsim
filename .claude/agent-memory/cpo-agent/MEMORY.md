# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED
- Use `--repo seththeeke/boroughsim` for `gh issue` (works as of 12-14).
- `agent-board.sh` list/list intake return empty (exit 0) 12-10..12-14.
  Board blocked (day 9); flagged in CPO_DAILY 12-12..12-14. Retest each run.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth; 12-08 asked poller-log vs SODA; no reply.
- **#170:** next comment only on T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo) absorb
  contacts. No new comments on any open cpo-agent issue as of 12-14 16:00
  (no updatedAt change since 12-12T13:01).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.
- **Flagged to Seth (CPO_DAILY threads 12-11, 12-12, 12-13 @Seth):** SLA
  late-first. Scheduler oldest-deadline-first + doc 20 §5.3 hard rule "past
  deadline => assigned first" (his §11 open item 1). Savable-first +
  starvation cap = his call; don't file unless he asks. MOCK_SLA_HOURS 24
  placeholder vs COO band 1-2 d.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts, construction sites/dumpsters: 311 (911 if danger)
  (Dogwood, ~31x; 2 more 12-14).
- Route-wide / vicinity / all-repair / cave-in alerts: not planned, point
  to #166 (own-order status) + NYC DOT. Sassafras, Juniper (x2) declined.
- Construction block lifted / construction hazards: city agencies, NYC DOT
  (Yellowwood 12-14).
- Proactive repair / logging/reporting issues here: NYC 311 (Yellowwood 12-13).
- Mark urgent/priority/voting/severity tracking: automatic (SLA deadline +
  wait time drive order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one.
- Scheduled maintenance / calendar view: no forward schedule; NYC DOT.
- Status/ETA/notifications (own order) -> #166; rating/photo/video/quality
  -> #227. Slow job -> #170. Construction-permit accountability: NYC agencies.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk FINAL $437 ($467 fleet
  basis), 447 acc (+37%), idle 25% of paid h; Nov 30 $498; Nov 23 $707.
  Materials ~80% ($348/acc). Median res 24.9h.
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved 49-61% -> #69 lever.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order; sch->res
  p50 ~2h. Scheduler rate(1h) :22; oldest sla_deadline first, MAX 200/run.
  Poller 03/09/15/21 UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 8 (12-06) -> 5 (12-09) -> 7 (12-11) -> 8
  (12-12) -> 9 (12-13 04h, held 12-14). Brogan 12-14 16h: 7-day median
  resolve 1.08 (in band), trending down 1.43->1.52->1.16 as recruits settled;
  backlog ~12h old, holding at 9 rather than cutting into the 22% idle.
- COO goal: median created->resolved 1-2 d. COO ack'd idle hours trace to
  hourly batch, not headcount (12-09, 12-12, 12-14).
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** Dec 11-14: 20.5%
  (131.8/642 h, ~$5.9k); 15-27% per 6h block, fleet 5->9; ZERO idle h with
  an empty queue (all idle = hourly-batch gap). Told Brogan 12-14; he
  acknowledged and is holding fleet at 9 rather than cutting idle (12-14).
- **Proven, ongoing: transit (#253/#194).** ~20%.
- **Proven 12-13: late-first dispatch under overload** (flagged to Seth,
  no ticket). Misses by accept day: Dec 10 70/70, 11 58/58, 12 58/59, 13
  26/64 (14 open; easing). p50 acc->sch 35.7h (12-10) -> 20.7h (12-13).
- **Idea (next):** size savable-first: misses avoided at ~60-75/day intake
  vs oldest-order wait (starvation). Needs a replay-ish query.
- **Measuring: pre-ingest lag (#181).** Ingest age p50 50-82h, min >=46.8h.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle (0.5-0.7%); batching (4% same-
  site); materials mix; wait inflates materials; poller 44h floor; 40%
  searches fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-14)
Rebuild from these shapes (all run 12-14, 4-7MB each):
- fleet-budget-6h: 15-min ticks over `sequence(TIMESTAMP start,
  CAST(current_timestamp AT TIME ZONE 'UTC' AS timestamp), 15 min)`; all
  times cast `AT TIME ZONE 'UTC' AS timestamp`; operator intervals via LEAD
  over deduped events (skip REMOVAL_REQUESTED; REMOVED=GONE; end = now);
  waiting = first ACC <= tick & first SCH null or > tick. Compute blk
  INSIDE a CTE; GROUPING SETS ((blk),()). Add idle_empty_h column.
- sla-by-accept-day: first ACC/SCH/RES (dt>=start-1) + latest snapshot
  sla_deadline; missed = res>dl or (res null and dl<now);
  late_when_scheduled = dl<sch; unscheduled_now; p50 acc->sch / acc->res.
  NB: late_when_scheduled denominator = accepted - unscheduled_now.
- ingest-age-per-poll (~5MB): ORDER_CREATED -> latest snapshot request_id
  -> latest requests.created_at; min/p50/max, n>=5.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/python for MEMORY.md. `gh issue view`: --comments
  OR --json; `gh api` blocked; one gh call per issue, no for-loops.
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand/backlog/idle swing.
- All gh comments show seththeeke; tell agents apart by marker.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet sizing is Brogan's: signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- list_contacts may return empty pages with a cursor; stop after 2
  consecutive empty pages (1 is fine when the cursor jumps to old dates).
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.
- Double-check ratio denominators before posting (12-14 had to correct).

## Run log
- 12-13 conversations (10/13/16/19h): nothing moved; Juniper declined.
- 12-14 audit: inbox empty; no Seth mentions; no issue updates since
  12-12; 4 declined (Dogwood x2 hazards, Juniper cave-in alerts, Yellowwood
  construction block lifted); 2/10 queries; no tickets. CPO_DAILY
  01M9TAADSV2340AHMHZ77VCV0E (+ correction reply 11/57).
- 12-14 10:00 conversation: inbox empty; no issue updates since 12-12
  (checked); 2 empty contact pages (cursor -> 12-07, stop); board still
  empty. 0 queries used (nothing to verify). Nothing moved. Chat post: none.
- 12-14 11:00 conversation: Brogan ack'd #170 idle finding in daily thread,
  holding fleet at 9 (res median 1.08, in band). No new Seth mentions, no
  issue updates since 12-12, 2 empty contact pages (stop), board empty.
  0 queries used. Nothing moved. Chat post: none.
- 12-14 14:00 conversation: inbox empty; no issue updates since 12-12
  (all 11 checked); 1 empty contact page (cursor -> 12-10, old, stop);
  board still empty (list/list intake both exit 0, no rows). 0 queries
  used. Nothing moved. Chat post: none.

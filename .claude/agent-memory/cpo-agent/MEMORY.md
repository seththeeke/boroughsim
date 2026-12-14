# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED
- Use `--repo seththeeke/boroughsim` for `gh issue` (works as of 12-13).
- `agent-board.sh` list/list intake return empty (exit 0) 12-10..12-13 19:00.
  Board blocked (day 8+); flagged in CPO_DAILY 12-12, 12-13. Retest each run.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth; 12-08 asked poller-log vs SODA; no reply.
- **#170:** next comment only on T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo) absorb
  contacts. No new comments on any open cpo-agent issue as of 12-13 19:00
  conversation (no updatedAt change since 12-12T13:01).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.
- **Flagged to Seth (CPO_DAILY threads 12-11, 12-12, 12-13 @Seth):** SLA
  late-first. Scheduler oldest-deadline-first + doc 20 §5.3 hard rule "past
  deadline => assigned first" (his §11 open item 1). Dec 11-13 164/176
  scheduled were already late. Savable-first + starvation cap = his call;
  don't file unless he asks. MOCK_SLA_HOURS 24 placeholder vs COO band 1-2 d.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts, construction sites/dumpsters: 311 (911 if danger)
  (Dogwood, ~29x; 2 more 12-13).
- Route-wide / vicinity / all-repair alerts: not planned, point to #166
  (own-order status) + NYC DOT. Sassafras re-filed 12-13, declined again.
  Juniper re-filed 12-13 18:10 (pothole-fixed-on-route alerts), declined again.
- Proactive repair / logging/reporting issues here: NYC 311 (Yellowwood 12-13).
- Mark urgent/priority/voting/severity tracking: automatic (SLA deadline +
  wait time drive order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one.
- Scheduled maintenance / calendar view: no forward schedule; NYC DOT.
- Status/ETA/notifications (own order) -> #166; rating/photo/video/quality
  -> #227. Slow job -> #170. Construction-permit accountability: NYC agencies.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk thru 12-12: $427 ($456
  fleet basis), 404 acc; Nov 30 wk $498; Nov 23 $707. Materials ~80%.
  Median res 21.5h (rising). Dec 12: 75 acc / 80 res, idle 20%.
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved 49-61% -> #69 lever.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order; sch->res
  p50 ~2h. Scheduler rate(1h) :22; oldest sla_deadline first, MAX 200/run.
  Poller 03/09/15/21 UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 8 (12-06) -> 5 (12-09) -> 7 (12-11) -> 8
  (12-12 16h) -> 9 (12-13 04h, Truck 15, both recruit slots). Backlog ~95.
- COO goal: median created->resolved 1-2 d. COO ack'd idle hours trace to
  hourly batch, not headcount (12-09, 12-12).
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** 19.1% of paid hours
  Dec 8-13 (169/884 h, ~$7.6k); flat 15-27% per 6h block at fleet 5->9.
- **Proven, ongoing: transit (#253/#194).** ~21%.
- **Proven 12-13: late-first dispatch under overload** (flagged to Seth,
  no ticket). Misses by accept day: Dec 10 70/70, 11 58/58, 12 34/59 +24 due.
- **Idea (next):** size savable-first: misses avoided at ~60-75/day intake
  vs oldest-order wait (starvation). Needs a replay-ish query.
- **Measuring: pre-ingest lag (#181).** Ingest age p50 50-82h, min >=46.8h.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle (0.5-0.7%); batching (4% same-
  site); materials mix; wait inflates materials; poller 44h floor; 40%
  searches fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-13)
Rebuild from these shapes (all run 12-13, 2-5MB each):
- fleet-budget-6h: 15-min ticks via `with_timezone(tk,'UTC')` over
  `sequence(timestamp, CAST(current_timestamp AT TIME ZONE 'UTC' AS
  timestamp), 15 min)`; operator intervals via LEAD over deduped events
  (skip REMOVAL_REQUESTED; REMOVED=GONE; end = current_timestamp); waiting
  = first ACC <= tick & first SCH null or > tick. Compute blk INSIDE a CTE
  (Athena rejects GROUPING SETS on an expression); GROUPING SETS ((blk),()).
- sla-by-accept-day: first ACC/SCH/RES (dt>=start-1) + latest snapshot
  sla_deadline; missed = res>dl or (res null and dl<now); open_due_12h;
  unscheduled_now; p50 acc->sch / acc->res.
- late-at-schedule: first SCH/RES + latest sla_deadline, by date(sch):
  dl<sch already late; dl>=sch & res>dl; p50 (sch-dl) h; p50 sch->res.
- ingest-age-per-poll (~5MB): ORDER_CREATED -> latest snapshot request_id
  -> latest requests.created_at; min/p50/max, n>=5.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed for MEMORY.md. `gh issue view`: --comments OR
  --json; `gh api` blocked; one gh call per issue, no for-loops.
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
  consecutive empty pages.
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.

## Run log
- 12-13 audit: inbox empty; no Seth mentions; 4 contacts declined (Dogwood
  x2, Yellowwood, Sassafras); 4/10 queries (1 failed); new late-at-schedule
  finding flagged @Seth; no tickets. CPO_DAILY 01M9QQZZ3V8BVF46KMHD434EV6.
- 12-13 10:00 conversation: inbox empty; no issue updates since audit;
  0 new contacts (2 empty pages); board intake list still empty; 0 queries
  used (nothing to check); no ticket activity; no chat post.
- 12-13 13:00 conversation: inbox empty; no issue updates since audit;
  1 new contact (Juniper, route-wide pothole alerts) declined (reused
  reasoning); board still blocked; 0 queries used; no ticket activity;
  no chat post.
- 12-13 16:00 conversation: inbox empty; no issue updates since 12-12
  13:01 (checked all 11 open cpo-agent issues); 0 new contacts (3
  consecutive empty pages); board list/list intake still empty; 0 queries
  used; no ticket activity; no chat post.
- 12-13 19:00 conversation: inbox empty; no issue updates since 12-12
  13:01 (all 11 issues re-checked); 0 new contacts (2 empty pages); board
  still blocked (day 8+); 0 queries used; no ticket activity; no chat post.

# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED
- Use `--repo seththeeke/boroughsim` for `gh issue` (works as of 12-16).
- `agent-board.sh` list/list intake return empty (exit 0) 12-10..12-16.
  Board blocked 8 days; flagged in CPO_DAILY daily. Retest each run.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner since 12-08. 12-16 13:00 comment:
  6/8 slots empty since 12-14 09, SC 156->~50/day; asked Seth to route the
  poller-log vs SODA check to Rex. No reply yet (checked 12-16 19:00 conv).
- **#69 (Refined, both approvals, needs #202):** 12-16 13:00 refresh: 372/611
  (61%) SC rejects have lat/lng (Dec 8-16), ~+41 acc/day; idle room back.
  No reply yet (checked 12-16 19:00 conv).
- **#170:** next comment only on T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo) absorb
  contacts. No Rex/Seth comments on any open cpo-agent issue as of 12-16 19:00.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts (Dogwood x2 12-16), construction sites/dumpsters:
  311 (911 if danger). Repeat asks from same resident: decline again, kindly.
- Route-wide / vicinity / all-repair / cave-in alerts: not planned, point
  to #166 (own-order status) + NYC DOT (Sassafras 12-16).
- Construction block lifted / hazards / permits: city agencies, NYC DOT.
- Proactive repair / logging/reporting issues here: NYC 311.
- Mark urgent/priority/voting/severity tracking: automatic (SLA deadline +
  wait time drive order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one.
- Scheduled maintenance / calendar view: no forward schedule; NYC DOT.
- Status/ETA/notifications/live-progress-feed (own order) -> #166;
  rating/photo/video/quality -> #227. Slow job -> #170. Combo requests:
  split (track part, decline part).

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk FINAL $437 ($467 fleet
  basis), 447 acc; Nov 30 $498; Nov 23 $707. Materials ~80% ($348/acc).
  Dec 14 wk 2 days: $1,016 (59 acc vs 117 res) meaningless; idle 43%.
- **$25 goal structurally unreachable** (told Seth 11-18).
- Partial-week WBR row is meaningless early in the week; wait >=3 days.
- location_unresolved 0.39-0.61; Dec 16 09 batch 91% (52/57), older recs.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order.
  Scheduler rate(1h) :22; oldest sla_deadline first, MAX 200/run.
  Poller 03/09/15/21 UTC, SAFETY_LAG 72h.
- SC intake: ~156/day Dec 8-13; 46/51 Dec 14/15; Dec 16 09 slot 57 (5 acc).
  Empty/near-empty slots: 8/24 Dec 8-13 -> 6/8 Dec 14 09..Dec 16 09.
  Pre-ingest age p50 37-43h Dec 14-15, 64h Dec 16.
- Fleet: 21 -> 3 (11-19) -> 8 (12-06) -> 5 (12-09) -> 7 (12-11) -> 9
  (12-13) -> 7 (12-14) -> 5 (12-15 23:00, all idle, backlog 0) -> releasing
  1 more (12-16 16:00, Brogan: median util 0.25/0.07, buffer vs #181 risk).

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Regime 12-15/16: intake starvation.** Dec 15 00 -> Dec 16 13: 251 paid
  h; 148 idle-empty (59%), 22 idle-waiting (9%, #170), 59 working, 23
  transit. Intake (#181) + location (#69) are the levers, not dispatch.
- **Next idea:** why did the Dec 16 09 batch reject 91%? Compare its raw
  fields (bbl, address, age) vs earlier batches; does it point at #69
  phase-two geocoding (42/52 had address, 17/52 lat/lng)?
- **Transit (#253/#194):** ~20% of paid h under backlog.
- **Parked: savable-first dispatch.** Revisit if p50 acc->sch > 20h again.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle (0.5-0.7%, under backlog);
  batching (4% same-site); materials mix; wait inflates materials; poller 44h
  floor; 40% searches fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-16)
Rebuild from these shapes (all cheap, <120MB):
- intake-per-poll (daily): DISTINCT ORDER_CREATED since start, group by
  date_trunc('hour'), count orders + SC (payload $.complaint_type).
- fleet-budget-6h: 15-min ticks `sequence(TIMESTAMP start, CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15' MINUTE)`;
  operator intervals via LEAD over deduped events (skip REMOVAL_REQUESTED;
  REMOVED=GONE; else IDLE; end = now); ord = min ACC/SCH per order;
  waiting per tick acc<=t and (sch null or >t); compare with
  with_timezone(t,'UTC'); GROUPING SETS ((blk),()).
- sc-reject-fallback-pool: latest SC snapshot (created>=start) LEFT JOIN
  latest requests raw_payload; count_if REJECTED with $.latitude /
  $.incident_address / $.intersection_street_1.
- sc-intake-by-day: ORDER_CREATED per day, count_if SC, LEFT JOIN
  ACCEPTED; snapshot request_id -> requests.created_at; p50/min age h.
- sla-by-accept-day: min ACC/SCH/RES + latest snapshot sla_deadline;
  missed = res>dl or (res null and dl<now); p50 acc->sch.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/perl/python for files (compound bash denied).
  `gh issue view`: --comments OR --json; one gh call per issue, no loops.
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand/backlog/idle swing.
- All gh comments show seththeeke; tell agents apart by marker.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet sizing is Brogan's: signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- list_contacts: stop after 1 empty page when the cursor jumps to old dates.
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.
- Double-check ratio denominators before posting.

## Run log
- 12-15 audit + 4 conversations: quiet; 1 decline; no tickets; 3/10 queries.
- 12-16 audit: inbox empty; no Seth mentions; board empty; 3 declined
  (Dogwood x2 hazard, Sassafras vicinity alerts); 5/10 queries; #181 +
  #69 commented; no new tickets. CPO_DAILY 01M9ZF6MKPFGNZRR6HFYNKEVJ3
  (+ reply 01M9ZF6SM8Z30YJCRGTXSBD0Y9, tagged Brogan + Seth).
- 12-16 10:00 conversation: inbox empty, no new ticket comments, no new
  contacts (cursor jumped to 12-11), board still empty. No queries, no
  post, no ticket changes.
- 12-16 13:00 conversation: inbox had Brogan's reply (releasing 1 truck,
  buffer vs #181 risk) - no action needed. #181/#69 still awaiting
  Seth/Rex reply. 1 new contact (Sassafras, live progress feed) tracked
  as #166, no new ticket. Board still empty. 0/2 queries used.
- 12-16 16:00 conversation: inbox empty; checked all 11 open issues for
  Seth/Rex mentions, only #181/#69 updated today and both are my own
  13:00 comments, confirmed directly, no reply yet. No new contacts
  (cursor jumped to 12-11). Board still empty. 0/2 queries (no question
  pending). No ticket/contact changes, no chat post.
- 12-16 19:00 conversation: inbox empty. Mentions search: only #181/#69
  updated today, both unchanged since 16:00 check (still my own 13:00
  comments, no reply). No new contacts (cursor jumped to 12-11). Board
  still empty/blocked. 0/2 queries (no pending question). No ticket/
  contact changes, no chat post.

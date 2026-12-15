# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED
- Use `--repo seththeeke/boroughsim` for `gh issue` (works as of 12-15).
- `agent-board.sh` list/list intake return empty (exit 0) 12-10..12-15
  (confirmed again 16:00). Board blocked 6 days running; flagged in
  CPO_DAILY 12-12..12-15. Retest each run.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth; 12-08 asked poller-log vs SODA; no reply.
- **#170:** next comment only on T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo) absorb
  contacts. No new comments on any open cpo-agent issue as of 12-15 16:00
  (all updatedAt unchanged since 12-12 or earlier, re-checked this run).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.
- **Flagged to Seth 12-11..13:** SLA late-first under overload; savable-first
  = his call (doc 20 §11 item 1). Overload ended 12-14; parked.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search (Ginkgo 12-15).
- Hazard detection/alerts, construction sites/dumpsters: 311 (911 if danger).
- Route-wide / vicinity / all-repair / cave-in alerts: not planned, point
  to #166 (own-order status) + NYC DOT.
- Construction block lifted / hazards / permits: city agencies, NYC DOT.
- Proactive repair / logging/reporting issues here: NYC 311.
- Mark urgent/priority/voting/severity tracking: automatic (SLA deadline +
  wait time drive order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one.
- Scheduled maintenance / calendar view: no forward schedule; NYC DOT.
- Status/ETA/notifications (own order) -> #166; rating/photo/video/quality
  -> #227. Slow job -> #170. Combo requests: split (track part, decline part).

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk FINAL $437 ($467 fleet
  basis), 447 acc; Nov 30 $498; Nov 23 $707. Materials ~80% ($348/acc).
- **$25 goal structurally unreachable** (told Seth 11-18).
- Partial-week WBR row is meaningless early in the week (cost = resolved
  backlog, acc = new); wait for >=3 days before quoting.
- location_unresolved 41-61% -> #69 lever.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order. Demand
  ~60 acc/day ≈ 132 op-h/day; fleet 7 = 168 h/day -> ~35 idle h/day
  structural. Scheduler rate(1h) :22; oldest sla_deadline first, MAX 200/run.
  Poller 03/09/15/21 UTC, SAFETY_LAG 72h.
- SC intake: 143-161/day midweek; Mondays low (Dec 7 90, Dec 14 46) =
  weekend 311 lag. Pre-ingest age p50 fell 82h (12-07) -> 37-44h (12-14/15),
  min 27.5h, no poller code change (SODA side).
- Fleet: 21 -> 3 (11-19) -> 8 (12-06) -> 5 (12-09) -> 7 (12-11) -> 9
  (12-13) -> 7 (12-14 23:01, backlog 0, all idle), **holding at 7** per
  Brogan 12-15 16:00 (backlog 12, median 1.13d, matches 132h-need/168h-paid
  math; watching idle as intake settles).
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Regime change 12-15: backlog cleared.** Dec 11-14: ALL idle was with
  orders waiting (#170 batch gap, ~20% of paid h). Dec 15 00-12: 66/73 idle
  h on empty queue = overcapacity (Brogan's lever, he cut 9->7, now holding).
  #170 still shows when a poll lands (6.3 h idle-waiting 06-12 block).
- **Next idea:** in the low-backlog regime, measure idle-with-waiting per
  poll landing (03/09/15/21 + :22 scheduler) to size #170 when queue is thin.
- **Transit (#253/#194):** ~20% of paid h (168/840 Dec 11-15).
- **Parked: savable-first dispatch.** SLA misses Dec 10-12 ~100%, Dec 13
  26/64, Dec 14 0/27. Revisit if p50 acc->sch > 20h again.
- **Measuring: pre-ingest lag (#181).** Now shrinking (see WBR).
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle (0.5-0.7%, under backlog);
  batching (4% same-site); materials mix; wait inflates materials; poller 44h
  floor; 40% searches fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-15)
Rebuild from these shapes (all run 12-15, 4-20MB each):
- fleet-budget-6h: 15-min ticks `sequence(TIMESTAMP start, CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15' MINUTE)`;
  operator intervals via LEAD over deduped events (skip REMOVAL_REQUESTED;
  REMOVED=GONE; else IDLE; end = now); ord = min ACC/SCH per order (dt>=
  start-15d); waiting per tick via LEFT JOIN acc<=t and (sch null or >t);
  blk inside CTE; GROUPING SETS ((blk),()); idle_waiting vs idle_empty.
- sla-by-accept-day: min ACC/SCH/RES (dt>=start-1) + latest snapshot
  sla_deadline (SC only); missed = res>dl or (res null and dl<now);
  late_when_scheduled = dl<sch; unscheduled_now; p50 acc->sch.
- sc-intake-by-day (~20MB): ORDER_CREATED per day, count_if SC, LEFT JOIN
  ACCEPTED; latest snapshot request_id -> latest requests.created_at
  (dt>=start-10d); min/p50 age h.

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
- list_contacts may return empty pages with a cursor; stop after 1 empty
  page when the cursor jumps to old dates.
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.
- Double-check ratio denominators before posting.

## Run log
- 12-15 audit: inbox empty; no Seth mentions; no issue updates; board
  empty; 1 declined (Ginkgo, crew metrics); 3/10 queries; no tickets.
  CPO_DAILY 01M9WWR066RGNPDKCT08R5APJ0 (+ reply 01M9WWR4XQ...).
- 12-15 10:00 conversation: inbox empty, no Seth/Rex comments on any open
  issue, no new contacts (empty page, cursor -> 12-10), board still empty
  (day 5). 0/2 queries used (nothing to check). No post.
- 12-15 13:00 conversation: inbox had Brogan's ack reply on CPO_DAILY (no
  question, marked read). No Seth mentions (all 11 open issues' updatedAt
  unchanged since <=12-12). No new contacts (empty page, cursor -> 12-10).
  Board still empty. 0/2 queries (nothing to check). No post.
- 12-15 16:00 conversation: identical quiet state — inbox empty, no Seth/
  Rex comments on any open issue, no new contacts (cursor still -> 12-10),
  board still empty (day 6). 0/2 queries used. No post.

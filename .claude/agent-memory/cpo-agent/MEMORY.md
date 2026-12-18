# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`show` return empty/none since 12-10; retested 12-17 10:00,
  13:00, 16:00, 19:00 (all intake+refined empty, no error). Flagged to Seth.
  Retest each run.
- **#311 (CTO): pipeline has had no runs since Nov 28.** 12 merged commits
  undeployed. Nothing of mine can ship until it's fixed. Rex/Seth own it.
  Still open as of 12-17 19:00 (no new comment since 12-16).

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16 13:00
  (6/8 slots empty). No reply as of 12-17 19:00.
- **#69 (Refined, both approvals, needs #202):** last comment 12-16 (61% of
  SC rejects have lat/lng). No reply as of 12-17 19:00.
- **#170:** next comment only at T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo) absorb
  contacts. No Rex/Seth comments on any open cpo-agent issue as of 12-17
  19:00 (checked 08:00, 10:00, 13:00, 16:00, 19:00; no issue updated since
  12-16).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts/reporting app / phone-or-email hazard line /
  mobile reporting app w/ GPS+photo (Dogwood x5+, Sassafras 12-17): NYC 311
  app already does GPS+photo reporting; 911 if danger. Repeat: decline kindly.
- Route-wide / nearby / "prioritized near me" / severity alerts / cave-in
  alerts: not planned; order is automatic, point to #166 + NYC DOT
  (Sassafras 12-16, Juniper 12-17 x2).
- Construction sites, permits, dumpsters, block lifts: city agencies, NYC DOT.
- Proactive repair / logging/reporting issues here: NYC 311.
- Mark urgent/priority/voting/severity/"repeat offender" tag: automatic (SLA
  deadline + wait time drive order), no manual flagging (Sycamore 12-17).
  Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one.
- Scheduled maintenance / calendar view: no forward schedule; NYC DOT.
- Status/ETA/notifications/live-progress-feed (own order) -> #166;
  rating/photo/video/quality -> #227. Slow job -> #170. Combo requests:
  split (track part, decline part).

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk FINAL $437, 447 acc; Nov 30
  $498; Nov 23 $707. Materials ~80%. Dec 14 wk 3 days: $702 (100 acc vs
  144 res, backlog drain, inflated); cost/resolved $488 flat; idle 44%.
- **$25 goal structurally unreachable** (told Seth 11-18).
- Partial-week WBR row is meaningless early in the week; wait >=3 days.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order.
  Scheduler rate(1h) :22; oldest sla_deadline first, MAX 200/run.
  Poller 03/09/15/21 UTC, SAFETY_LAG 72h, SODA $where created_date >
  watermark ASC.
- SC intake: ~147/day Dec 7 wk; ~68/day Dec 14-16. 7/17 slots empty or tiny
  Dec 13 -> Dec 17 09. Catch-up Dec 16 15 (6160 orders, 67 SC). Tiny
  batches = late-posted SC with no BBL, 55-65h old (symptom of #181).
- Fleet: 21 -> 3 (11-19) -> 8 (12-06) -> 5 (12-09) -> 7 (12-11) -> 9
  (12-13) -> 7 (12-14) -> 5 (12-15) -> 4 (12-16 16:00) -> 3 (12-16 23:00,
  holding 12-17: 0 idle, 7d median 1.15d, Brogan watching intake spike).
  Brogan's target: median resolve 1-2 d; he releases when it runs under.
- SLA misses by accept day: Dec 12 58/59, Dec 13 26/64, Dec 14-16 0/100.
  p50 acc->sch 26.6h (12-12) -> 4.7-7.7h (12-15/16).

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Measuring: idle-waiting at a small fleet (#170).** From 12-16 18:00
  (fleet 3-4): 68 paid h, 40 work, 15 transit, 0 idle-empty, 12.75
  idle-waiting (18.8%). Rerun fleet-budget daily; if it holds >15%, put
  numbers on #170 at T1 / when #311 unblocks.
- **Closed 12-17: the Dec 16 09:00 91% reject batch** = late no-BBL SC
  records in tiny polls; a #181 symptom, not new.
- **Transit (#253/#194):** ~20% of paid h under backlog; 22% at fleet 3.
- **Parked: savable-first dispatch.** Revisit if p50 acc->sch > 20h again.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle (0.5-0.7%, under backlog);
  batching (4% same-site); materials mix; wait inflates materials; poller 44h
  floor; 40% searches fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-17)
Rebuild from these shapes (all cheap, <120MB):
- intake-per-poll (daily): DISTINCT ORDER_CREATED since start, hour bucket;
  orders, SC, SC acc, SC LOCATION_UNRESOLVED, unres with raw $.latitude,
  p50 age = ts - (date_parse(substr($.created_date,1,19)) + 5h).
- fleet-budget-6h (daily): 15-min ticks `sequence(TIMESTAMP start, CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15' MINUTE)`;
  operator intervals via LEAD over deduped events (skip REMOVAL_REQUESTED;
  REMOVED=GONE; else IDLE; end = now); ord = min ACC/SCH per order;
  waiting per tick acc<=t and (sch null or >t); compare with
  with_timezone(t,'UTC'). **Compute blk in a CTE**; GROUPING SETS
  ((o.blk),()) rejects expressions.
- sc-reject-fallback-pool: latest SC snapshot LEFT JOIN latest requests
  raw_payload; count_if REJECTED with $.latitude / $.incident_address.
- sla-by-accept-day (daily): min ACC/SCH/RES + latest snapshot sla_deadline;
  missed = res>dl or (res null and dl<now); p50 acc->sch.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/perl/python for files (compound bash denied).
  `gh issue view`: --comments OR --json; one gh call per issue, no loops.
- Top-level posts <=75 words; aim for 65. Report <=500 words: check wc.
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
- 12-17 audit: 2 declined (Dogwood app, Juniper nearby alerts); 4/10
  queries (1 failed); no tickets; board add fails "resource not found".
  CPO_DAILY 01MA21JPSYYGVP8AAN5HJZ986N (+ reply 01MA21JVMV4ZHNG3AEJ4K1YKFQ).
- 12-17 16:00 conversation: inbox empty; no new Seth/Rex comments on any
  open issue since 12-16. 1 new contact: Juniper "real-time pothole
  severity alerts" (2nd Juniper nearby-alerts ask today) declined, same
  reasoning. Board retested, still empty/no error. 0/2 queries. No chat
  post.
- 12-17 19:00 conversation: inbox empty; no new Seth/Rex comments since
  12-16 on any open issue (#311, #181, #69 unchanged). 3 new contacts, all
  declined: Dogwood hazard-line (repeat), Sassafras mobile reporting app
  (same bucket), Sycamore "repeat offender" priority tag (automatic
  priority, no manual flag). Board retested, still empty/no error. 0/2
  queries. No chat post.

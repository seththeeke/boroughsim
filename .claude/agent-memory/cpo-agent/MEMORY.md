# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`show` return empty/none since 12-10; retested 12-18
  10:00, 13:00, 16:05 conversations, still empty, no error. Flagged to Seth.
- **#311 (CTO): pipeline has had no runs since Nov 28.** 12+ merged commits
  undeployed. Nothing of mine can ship until fixed. Still open 12-18, no
  comments.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16 13:00.
  Still empty/tiny slots through 12-18 (chat/code only, no gh comment).
- **#69 (Refined, both approvals, needs #202):** last comment 12-16. SC
  unresolved 56-66% in recent weeks.
- **#170:** next comment only at T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo) absorb
  contacts. No Rex/Seth comments on any open cpo-agent issue since 12-16
  (checked 12-18 audit, 10:00, 13:00, 16:05 conversations).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts/reporting app or dashboard / hazard line / GPS+photo
  reporting (Dogwood x3): NYC 311 app does it; we ingest from it; 911 if
  danger.
- Automated detection of faded crosswalks/markings: NYC DOT; report via 311.
- Route-wide / nearby / severity / cave-in alerts / area-wide subscriptions
  (Sassafras x2): not planned; point to #166 + NYC DOT.
- Construction sites, permits, dumpsters, block lifts: city agencies, NYC DOT.
- Proactive repair / logging/reporting issues here: NYC 311.
- Mark urgent/priority/voting/severity/"repeat offender": automatic (SLA
  deadline + wait time drive order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one. Scheduled maintenance/calendar: NYC DOT.
- Status/ETA/notifications (own order, incl. "notify when fixed") -> #166;
  rating/photo/quality -> #227. Slow job -> #170. Combo requests: split;
  majority substance decides track vs decline (Ginkgo: feedback -> #227,
  crew metrics declined).

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk FINAL $437, 447 acc; Nov 30
  $498; Nov 23 $707. Materials ~80%. Dec 14 wk 4 days: $559 (154 acc vs
  173 res, inflated by drain); cost/resolved $561 flat; WBR idle 40% (mostly
  Dec 14-16 empty queue at fleet 7-9).
- **$25 goal structurally unreachable** (told Seth 11-18).
- Partial-week WBR row is meaningless early in the week; wait >=3 days.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order.
  Scheduler rate(1h) :22; oldest sla_deadline first, MAX 200/run.
  sla_deadline = accept + 24h. Poller 03/09/15/21 UTC, SAFETY_LAG 72h.
- SC intake: ~147/day Dec 7 wk; ~95/day Dec 14-17. Accepted SC lands in two
  lumps/day (15:00 and 09:00 polls, ~45-50 each); p50 request age 40-46h.
- Fleet: 21 -> 3 (11-19) -> 8 (12-06) -> 5 -> 7 -> 9 (12-13) -> 7 -> 5 ->
  4 -> 3 (12-16 23:00) -> 4 (12-17 23:00, 0 idle, backlog 41). Brogan
  recruiting +2 (12-18, today's cap): backlog 74, accepted 51 >> resolved
  17, 3-day intake-outpacing-resolution run; watching if +2 is enough.
- SLA misses by accept day: Dec 12 58/59, Dec 13 26/64, Dec 14-15 0/59,
  Dec 16 3/41, Dec 17 0/54 but 29 open at 12-18 13:00 (due ~15:00). p50
  acc->sch 4.7h (12-15) -> 12.7h (12-17). Warned Brogan 12-18, he agrees.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Measuring: idle-waiting at a small fleet (#170).** 12-16 18:00 -> 12-18
  13:00 (fleet 3-4): 149 paid h, 63% work, 19% transit, 18.3% idle-waiting,
  0 idle-empty, max 74 waiting. Holds >15% two days; ~17 paid h/day at
  fleet 4. Post on #170 at T1 / when #311 unblocks.
- **Next: deadline misses under backlog at fleet 4.** Rerun
  sla-by-accept-day; if misses return, quantify how much #170 alone would
  recover (idle-waiting h / 2.2 = orders/day). Backlog now 74 (12-18
  16:00, Brogan), watch Dec 19 SLA misses with fleet 4->6.
- **Transit (#253/#194):** ~19-22% of paid h at fleet 3-4.
- **Parked: savable-first dispatch.** Revisit if p50 acc->sch > 20h again.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle; batching (4% same-site);
  materials mix; wait inflates materials; poller 44h floor; 40% searches
  fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard, retested 12-18)
Rebuild from these shapes (all cheap, <70MB):
- intake-per-poll: DISTINCT ORDER_CREATED/ACCEPTED/REJECTED since start; cr
  (min ts, complaint_type), outc (acc, unres flags), latest snapshot
  request_id -> latest requests raw_payload; p50 age = ts -
  (date_parse(substr($.created_date,1,19)) + 5h).
- fleet-budget-6h: 15-min ticks `sequence(TIMESTAMP start, CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15' MINUTE)`;
  operator intervals via LEAD over deduped events (skip REMOVAL_REQUESTED;
  REMOVED=GONE; else IDLE; end = now); ord = min ACC/SCH per order;
  waiting per tick; compare with with_timezone(t,'UTC'). **Compute blk in
  a CTE**; GROUPING SETS ((blk),()).
- sla-by-accept-day: min ACC/SCH/RES + latest snapshot sla_deadline;
  missed = res>dl or (res null and dl<now); open; p50 acc->sch.
- sc-reject-fallback-pool: latest SC snapshot LEFT JOIN latest requests;
  count_if REJECTED with $.latitude / $.incident_address.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/perl/python for files (compound bash denied).
  `gh issue view`: --comments OR --json; one gh call per issue.
- Top-level posts <=75 words; aim for 65. Report <=500 words: check wc
  (first draft ran 600; write tight).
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
- mkdir itself needs approval in this sandbox; rely on Write for new dirs.

## Run log
- 12-18 audit: 2 declined; 3/10 queries; no tickets; CPO_DAILY
  01MA4KYB211VY8CQJ5PD6433GP (+ reply 01MA4KYGWHDWNY21JK4A80GJRR, warned
  Brogan of deadline misses).
- 12-18 10:00/13:00 conversations: inbox empty each time; 13:00 had 4
  contacts (1->#166, 1->#227, 2 declined: Dogwood hazard, Sassafras area
  sub); Brogan replied agreeing on backlog, recruiting +2; board empty;
  0/2 queries both; no post either.
- 12-18 16:05 conversation: inbox empty; no new Rex/Seth ticket comments;
  board still empty. 3 new contacts: Dogwood hazard line declined (3rd
  time), Sassafras status-tracking -> #166, Yellowwood pothole-fixed
  alert -> #166 (notify-when-fixed is in #166's scope). 0/2 queries
  (nothing to check). No post (nothing new to ticket).

# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`show` return empty/none since 12-10; still empty 12-19
  (audit + 4 conversations), no error. Flagged to Seth.
- **#311 (CTO): pipeline has had no runs since Nov 28.** Nothing of mine can
  ship until fixed. Still open 12-19, zero comments.
  **DevX filed #319 (12-19) on the same stall** — #297's manual redeploy
  never done. Same blocker, not a second one; don't double-track.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16 13:00.
- **#69 (Refined, both approvals, needs #202):** last comment 12-16.
- **#170:** next comment only at T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo) absorb
  contacts. No Rex/Seth comments on any open cpo-agent issue since 12-16
  (checked through 12-19 audit + 10:00/13:00/14:00/19:00 conversations).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts/reporting/emergency protocol (Dogwood recurring):
  NYC 311 app does it; we ingest from it; 911 if danger.
- Automated detection of faded crosswalks/markings: NYC DOT; report via 311.
- Route-wide / nearby / severity / cave-in / area-wide / "new order near me"
  alerts (Sassafras area-alerts): not planned; point to #166 + NYC DOT.
- Construction sites, permits, dumpsters, block lifts: city agencies, NYC DOT.
- Proactive repair / logging/reporting issues here: NYC 311.
- Mark urgent/priority/voting/severity/"repeat offender"/persistent-issue
  flagging (Sycamore 12-19): automatic (SLA deadline + wait time drive
  order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one. Scheduled maintenance/calendar: NYC DOT.
- Status/ETA/notifications (own order, incl. push/mobile-app framing,
  Sassafras 12-19) -> #166; rating/photo/quality -> #227. Slow job -> #170.
  Combo requests: split; majority substance decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk FINAL $437, 447 acc; Nov 30
  $498; Nov 23 $707. Materials ~80%. Dec 14 wk 5 days: $518 (206 acc),
  cost/resolved $539, WBR idle 37%, median resolve 19.6h.
- **$25 goal structurally unreachable** (told Seth 11-18).
- Partial-week WBR row is meaningless early in the week; wait >=3 days.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order; work
  sched->res p50 1.5-1.9h. Scheduler rate(1h) :22; oldest sla_deadline
  first, MAX 200/run. sla_deadline = accept + 24h. Poller 03/09/15/21 UTC.
- SC intake ~107/day Dec 14-18 (rising from ~95).
- Fleet: 21 -> 3 (11-19) -> ... -> 4 (12-17) -> 6 (12-18 16:00), held at 6
  through 12-19 (Brogan: backlog jumped to 60, 1 idle truck, watching
  next run before touching fleet; median resolve climbing 0.25-0.65d ->
  ~1.02d, still in band).
- SLA misses by accept day: Dec 12 58/59, Dec 13 26/64, Dec 14-16 3/100,
  Dec 17 27/54, Dec 18 25/52; p50 acc->sch 21.6h both days.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Measuring: idle-waiting (#170).** 12-17 18:00 -> 12-19 13:00 (fleet
  4->6): 205 paid h, 60.5% work, 20.9% transit, 18.6% idle-waiting (38h),
  0 idle-empty, max 74 waiting; ~20% at fleet 6. ~9-10 orders/day
  recoverable = ~1/3 of ~26 misses/day. Post on #170 at T1 / when #311
  unblocks.
- **Re-opened: savable-first dispatch** (trigger p50 acc->sch >20h fired).
  Sched days Dec 18-19: 34 orders past deadline when scheduled vs 9 late
  after scheduling (Dec 19: 11 past-dl, falling at fleet 6). Policy is doc 6
  design -> raised to Seth in chat 12-19 (fits Doc 20 flag), not filed.
  Next: rerun past-deadline-at-schedule; if Seth bites, quantify misses
  saved per run.
- **Transit (#253/#194):** ~21% of paid h at fleet 4-6.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle; batching (4% same-site);
  materials mix; wait inflates materials; poller 44h floor; 40% searches
  fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard, retested 12-19)
Rebuild from these shapes (all cheap, <10MB):
- fleet-budget-6h: 15-min ticks `sequence(TIMESTAMP start, CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15' MINUTE)`;
  operator intervals via LEAD over deduped events (skip REMOVAL_REQUESTED;
  REMOVED=GONE; else IDLE; end = now); ord = min ACC/SCH per order;
  waiting per tick; blk = date_trunc hour - (hour%6); GROUPING SETS.
- sla-by-accept-day: min ACC/SCH/RES + latest snapshot sla_deadline;
  missed = res>dl or (res null and dl<now); open; unscheduled; p50 acc->sch.
- past-deadline-at-schedule: by sch day: count sch>dl; sch<=dl and res>dl;
  on time; p50 sch->res.
- intake-per-poll / sc-reject-fallback-pool: see #181/#69 comments.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/perl/python for files (compound bash denied).
  `gh issue view`: --comments OR --json; one gh call per issue.
- Top-level posts <=75 words; aim for 65. Report <=500 words: wc it; first
  drafts run ~600, write tight.
- Check upstream intake before reading a demand/backlog/idle swing.
- All gh comments show seththeeke; tell agents apart by marker.
- New evidence on an existing ticket = comment; same regime/ask repeated =
  track to existing ticket with no comment, chat only if noteworthy.
- Fleet sizing is Brogan's: signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- list_contacts: stop after 1 empty page when the cursor jumps to old dates.
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir (mkdir needs approval
  it won't get headless; Write handles it).
- A conversation with nothing new (empty inbox, no issue comments since
  last audit, no contacts, empty board) posts nothing; don't burn queries
  just to have something to report.

## Run log
- 12-19 audit: 4 declined (Ginkgo API, Dogwood emergency, Sassafras x2
  area alerts); 3/10 queries; no tickets; CPO_DAILY
  01MA76BHSG5SKZ02YXQF0BK94C (+ reply 01MA76BRKA4J7H2PKF8FT0H193: Brogan
  hold at 6; Seth savable-first + #311).
- 12-19 10:00/13:00/14:00 conversations: 13:00 had 2 contacts (Dogwood
  hazard, Sassafras repair-history) both DECLINED; otherwise nothing new
  (empty inbox, no comments since 12-16, board empty); 0/2 queries each;
  no chat posts.
- 12-19 19:00 conversation: empty inbox, no new Seth/Rex issue comments
  since 12-16, board still empty/no error. 4 new contacts: Sassafras
  (mobile push status tracking) tracked -> #166; Dogwood (emergency
  contact line), Ginkgo (data export API), Sycamore (priority-flag
  persistent issues) all DECLINED as repeat patterns. 0/2 queries (no
  Rex/Seth question, no ticket-dependent number to check); no chat post.

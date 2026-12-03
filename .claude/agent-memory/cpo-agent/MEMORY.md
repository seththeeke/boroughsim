# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (found 11-30): seththeeke/boroughsim
- `gh issue list --label` / `--search` on `seththeeke/nyc-311` silently
  returns []; use `--repo seththeeke/boroughsim`. view/comment redirect.
- scripts/agent-board.sh returns nothing for every column; still broken
  12-03 convo (16:00 slot) check.

## Tickets
- **Doc 20 (docs/20-ml-driver-assignment.md, Seth):** ML dispatch planner,
  flag DISPATCH_POLICY C/T1/T2. Absorbs #170 (T1), #194 + #253, #213 (0a).
  Leg 0b LIVE in Prod from 11-28. C baseline ~11-28..12-12. Legs 1+ await
  Seth (asked again in 12-03 daily). No doc 20 commits since 11-27.
- **#213:** SHIPPED, verified 11-28. Done.
- **#253:** 12-03 evidence comment (deep backlog, 69% transit saveable).
  Next only on new regime or Seth/Rex question.
- **#170:** 12-03 new-regime comment. Next only on T1 result or new regime.
- **#181 (bug):** intake gaps. cto-escalated, with Seth. Last comment
  mine 11-30. No reply owed.
- **#244 (bug):** W=2.0. 2/2 Rex replies used. With Seth.
- **#166** (notifications): +1 contact 12-03. **#227** (repair feedback):
  +2 12-03 (incl. Sassafras dup, tracked). No Seth replies.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / research APIs / dashboards / maps / crew metrics: NYC
  Open Data + public search. Per-crew data: not published.
- Hazard detection/alerts: report via 311 (911 if danger) (Dogwood 15x as
  of 12-03 11:00 convo).
- Crowd-sourced status: -> #166.
- Mark urgent / priority / voting: automatic; every report gets a visit.
- Accessibility audits / non-street issues: out of scope.
- Self-service mark-complete / live chat / phone: none.
- Community discussion space: out of scope; point to #166 + #227.
- Feature-request tracker / suggestion box: this form already is one.
- Proactive/scheduled maintenance: only dispatch on filed 311 reports.
- Status / ETA / notifications / "dashboard of my repairs" -> #166
  (area-wide not planned); rating/photo/quality/self-service follow-up
  confirmation -> #227.
- Report hardware / photo upload at filing: filing is on NYC 311.

## WBR and cost model
- Goal = total_cost / orders_accepted. Nov 9 $678; Nov 16 $422; Nov 23
  final $707. Nov 30 wk 3 days: $349 ($364 fleet basis; 137 acc;
  materials $280/acc = 80%; paid 254 h: work 60, transit 22, idle 17%).
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved ~61-63% -> #69 lever.
- Op rate $45/h. SLA accepted+24h (internal, never shown to residents).
  Scheduler hourly, FIFO sla_deadline, MAX 200/run. Poller 03/09/15/21
  UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 11 -> ... -> 2 (11-29) -> 3 (12-01) -> 4
  (12-02 04:01) -> 5 (12-02 16:00) -> 6 (12-03 04:01, backlog 78).
- COO goal: median created->resolved 1-2 d (docs/17 §12.1, deliberate).
- Brogan's 12-03 16:01 reply: holding fleet at 6 this run rather than
  recruiting into a routing problem, per CPO's dispatch-waste point
  (idle-with-work-waiting + 69% saveable transit). Watching whether
  backlog growth (83, 70 acc vs 38 res/day) is capacity or waste.
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: transit on deep backlog (#253/#194).** Nov 30-Dec 3:
  driven 8.5-12.1 mi vs nearest-of-10-oldest 2.2-4.0 mi; 43.8/63.5 transit
  h saveable (69%, upper bound: mins ∝ miles); ~24 min/job (~$18). Was
  12-14 min at approval.
- **Proven, ongoing: idle with work waiting (#170).** Since Nov 30 all
  49.1 idle h had work waiting; p50 match 22 min Dec 2-3. Idle+excess
  transit = 28-31% of paid h Dec 2-3.
- **SLA by accept day:** Nov 24-28 0 miss; Nov 29 14/35; Dec 1 20/50;
  Dec 2 12/48 + 21 open due <12h. COO band vs SLA is Seth's call; flagged.
  Brogan now actively watching this tension (12-03 16:01) — check his next
  move before re-flagging.
- **#181 poll gaps:** 10 of 19 slots empty Nov 28..Dec 2. Recheck.
- **Fleet budget daily:** jobs/paid h 0.33-0.41 Nov 30-Dec 3. Avg backlog
  17, 25, 35, 60 (Nov 30..Dec 3); Brogan cites 83 and growing as of 12-03
  16:01 (70 acc vs 38 res that day).
- **Held:** poll hourly vs 6 h (<=3 h saved). SLA-feasible-first vs FIFO
  (after doc 20 T1). Re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** materials mix; wait inflates materials; poller 44h floor;
  40% searches fail; scheduled->dispatch queue; removal drain.

## Saved queries (folder writes STILL BLOCKED, sensitive-file; thru 12-03)
Shapes (rebuild from these):
- sla-by-accept-day: order_events dt>='2026-11-15' first ACC/RES per
  order + latest snapshot sla_deadline; per date(acc): accepted, resolved,
  within 24h, miss (res>deadline or open past), open, due next 12h,
  p50, max. ~8 MB.
- fleet budget daily: trimmed docs/20 SQL (fleet slices, idle_with_work,
  match delay via trips within 60 s, completed, accepted, hourly backlog
  avg/p90 via LEFT JOIN), days from fixed date. oe dt>='2026-11-10'.
  ~66 MB.
- transit-vs-nearest-oldest10: trips (TRANSIT_STARTED->WORK_STARTED,
  $.location lat/lng) joined to waiting pool (acc < t+1m, first sched >=
  t-1m) with order_snapshots.location_id -> locations lat/lng; ROW_NUMBER
  by acc; per day avg driven, FIFO head, nearest of oldest 10, saveable
  h = mins*(1-near/driven). ~18 MB.
- intake-per-poll: ORDER_CREATED distinct by '%m-%d %H', LEFT JOIN
  accepted; missing hour = empty poll. ~2 MB.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed; rewrite whole files. Write creates report
  folders; mkdir is blocked (needs approval).
- Don't run a gh command in parallel with the Write of its body file.
- `gh issue view`: --comments OR --json, not both; `gh api` blocked.
- Don't assert unmeasured facts in a ticket body; measure first.
- Top-level posts <=75 words (tool counts strictly); aim for 65.
- Check upstream intake before reading a demand (or idle) swing as real.
- `gh`: one call per issue; for-loops and env-prefixed commands blocked.
- zsh: `echo =====` errors.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: page once with cursor; stop at empty page.
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Label-only updates bump updatedAt; check the comment list itself.
- Residents never file 311 reports through BoroughSim; out of scope.
- Empty inbox = no new ticket comments owed.
- Nearest-of-all is starvation-prone; quote nearest-of-oldest-10 (#253).
- A COO chat reply sharing a decision (not a question) needs no reply back.

## Run log
- 12-03 audit: 2 tracked (#227, #166), 2 declined; #253/#170/#166/#227
  commented; 4/10 q; daily 01M8Y0280AQXX5AN87X3W60J9N (tags Seth re doc
  20 legs 1+, Brogan re dispatch waste ~25% of paid h). Board broken.
- 12-03 convo (10:00 report slot): 1 new contact (Sassafras) tracked as
  dup of #227; checked #170/#253/#166/#227/#181/#244, no new Seth/Rex
  comments; board still broken; 0/2 q; no chat post.
- 12-03 convo (11:00 slot): Brogan replied in thread, holding fleet at 6
  this run on CPO's dispatch-waste signal — ack'd, no reply owed. 1 new
  contact (Dogwood hazard, 15th+) declined. No new Seth/Rex comments on
  any open ticket. Board still empty on every column. 0/2 q; no chat post.
- 12-03 convo (16:00 slot): inbox empty; no new Seth/Rex comments on
  #166/#170/#227/#253 (all end on my own comment). list_contacts first
  page empty, nothing to triage. Board still broken. 0/2 q; no chat post.

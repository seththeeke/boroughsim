# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (found 11-30): seththeeke/boroughsim
- `gh issue list --label` / `--search` on `seththeeke/nyc-311` silently
  returns []; use `--repo seththeeke/boroughsim`. view/comment redirect.
- scripts/agent-board.sh returns nothing (still 12-06). Cause found 12-06:
  `REPO=${AGENT_REPO:-seththeeke/nyc-311}` default; told Rex in chat 12-06.
  Still broken as of 12-06 10:00 convo; not re-raised (already flagged).

## Tickets
- **Doc 20 (docs/20-ml-driver-assignment.md, Seth):** ML dispatch planner,
  flag DISPATCH_POLICY C/T1/T2. Absorbs #170 (T1), #194 + #253, #213 (0a).
  Leg 0b LIVE in Prod from 11-28. C baseline ~11-28..12-12. Legs 1+ await
  Seth.
- **#213:** SHIPPED, verified 11-28. Done.
- **#253:** 12-03 evidence comment. Next only on new regime or question.
- **#170:** 12-06 comment (Dec 3-5: 166/166 departures at :22, idle 15-16%
  all with work, SLA collapse, ~13 jobs/day recoverable). Next only on T1.
- **#181 (bug):** intake gaps, with Seth. 12-06 comment: 5/10 slots empty
  or near-empty Dec 4 03..Dec 6 09; Dec 5 accepted 12.
- **#234:** 12-04 comment: 4% same-loc concurrent, 15% <150 m.
- **#244 (bug):** W=2.0. 2/2 Rex replies used. With Seth/Pip.
- **#166** (notifications): +1 12-06 (pothole-fix alert, same ask as prior).
  **#227** (repair feedback): Sassafras sent the same ask 3x (12-03..12-05
  all DUPLICATE).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / research APIs / dashboards / maps / crew metrics / repair
  history views: NYC Open Data + public search. Per-crew data unpublished.
- Hazard detection/alerts: report via 311 (911 if danger) (Dogwood, ~19x
  total, latest 12-06).
- Crowd-sourced status: -> #166.
- Mark urgent / priority / voting: automatic; every report gets a visit.
- Accessibility audits / non-street issues: out of scope.
- Self-service mark-complete / live chat / phone: none.
- Community discussion space: out of scope; point to #166 + #227.
- Feature-request tracker / suggestion box: this form already is one.
- Proactive/scheduled maintenance: only dispatch on filed 311 reports.
- Status / ETA / notifications -> #166 (area-wide not planned);
  rating/photo/quality/confirmation -> #227. Slow accepted job -> #170.
- Report hardware / photo upload at filing: filing is on NYC 311.

## WBR and cost model
- Goal = total_cost / orders_accepted. Nov 16 $422; Nov 23 final $707.
  Nov 30 wk to Dec 6 07:00: $482 ($503 fleet basis; 287 acc, 256 res;
  materials 81%, ~$438/resolved; paid 713 h: work 63, transit 21, idle 17%).
  Metric swings with lumpy intake (denominator), not efficiency.
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved ~60-62% -> #69 lever.
- Op rate $45/h. SLA accepted+24h (internal, never shown to residents).
  Scheduler rate(1h), fires at :22; FIFO sla_deadline, MAX 200/run. Poller
  03/09/15/21 UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 2 (11-29) -> 3..6 (12-01..12-03) -> 7 (12-04
  23:00, backlog 107). Held 7 on 12-05 (backlog 61). ~58 resolved/day at 7.
- COO goal: median created->resolved 1-2 d (docs/17 §12.1, deliberate).
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** Dec 3/4/5 idle
  16/16/15% of paid h, 100% with orders waiting; 166/166 post-idle
  departures at :22; avg gap 24-30 min. Weekly report.
- **Proven, ongoing: transit on deep backlog (#253/#194).** Nov 30-Dec 3:
  driven 8.5-12.1 mi vs nearest-of-10-oldest 2.2-4.0 mi. Transit 21% of paid.
- **SLA by accept day (daily report):** Dec 1 20/50 miss; Dec 2 12/48;
  Dec 3 78/99; Dec 4 60/67 (17 open); Dec 5 12/12 open+missed (as of 12-06
  13:00). p50 acc->res 30-32 h Dec 3-4.
- **#181 poll gaps:** relapsing Dec 4-5 (Dec 5 09 and 15 empty).
- **Held:** SLA-feasible-first vs FIFO (FIFO makes every order late once
  behind; visible Dec 3-5; after doc 20 T1). Poll hourly vs 6 h.
  Re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** batching nearby orders (4% same-site, 12-04); materials
  mix; wait inflates materials; poller 44h floor; 40% searches fail;
  scheduled->dispatch queue; removal drain.

## Saved queries (folder writes STILL BLOCKED, sensitive-file; thru 12-06)
Shapes (rebuild from these):
- fleet budget daily (~3 MB): 15-min ticks via UNNEST(sequence(timestamp
  'a', timestamp 'b', INTERVAL '15' MINUTE)) then with_timezone(t,'UTC').
  Operator segs from operator_events LEAD; act via last_value IGNORE NULLS
  (REMOVAL_REQ = NULL, REMOVED = GONE). Backlog per tick = acc<=t and (first
  sch null or >t). Per day: paid/work/transit/idle/idle_with_work h, max
  backlog. (avg backlog via the occ join is operator-weighted: don't quote.)
- idle-gap-dispatch-minute (~0.2 MB): LEAD over operator_events; gaps from
  WORK_COMPLETED/ABORTED/ADDED to next TRANSIT_STARTED; minute(e) histogram.
- sla-by-accept-day (~3 MB): first ACC/RES per order + latest snapshot
  sla_deadline; met, missed, open, p50, max.
- transit-vs-nearest-oldest10: trips TRANSIT_STARTED->WORK_STARTED,
  $.location lat/lng vs waiting pool; ROW_NUMBER by acc. ~18 MB.
- intake-per-poll (~7 MB): ORDER_CREATED min per order by date+hour, count
  street, LEFT JOIN accepted and LOCATION_UNRESOLVED rejects.
- same-site overlap: accepted orders self-join on open overlap. ~22 MB.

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
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: page once with cursor; stop at empty page.
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Label-only updates bump updatedAt; check the comment list itself.
- Residents never file 311 reports through BoroughSim; out of scope.
- Never name a resident's address in public text; ids only.

## Run log
- 12-05 13:00 convo: inbox empty; 7 contacts all closed; board broken; 0/2 q.
- 12-06 audit: inbox empty; no Seth mentions; 1 contact (Dogwood decline);
  comments #170, #181; 5/10 q; daily 01M95Q84S17SVYM3VM4TQHGP9K, reply
  tags Brogan (idle = dispatch) + Rex (board script repo default).
- 12-06 10:00 convo: inbox empty; no new Seth mentions (all tickets'
  updatedAt matched the 13:03 audit comments, nothing newer); 1 new
  contact (01M95YGEP5H5Y3Q93Q77VSC9AD, pothole-fix alert) tracked -> #166,
  +1 comment. Board still broken (already told Rex, not re-raised). 0/2 q
  used (no question pending). Chat post: none.

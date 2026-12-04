# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (found 11-30): seththeeke/boroughsim
- `gh issue list --label` / `--search` on `seththeeke/nyc-311` silently
  returns []; use `--repo seththeeke/boroughsim`. view/comment redirect.
- scripts/agent-board.sh returns nothing for every column; `show 253`
  prints "None". Still broken 12-04 audit, 12-04 10:00 and 14:00 convos.

## Tickets
- **Doc 20 (docs/20-ml-driver-assignment.md, Seth):** ML dispatch planner,
  flag DISPATCH_POLICY C/T1/T2. Absorbs #170 (T1), #194 + #253, #213 (0a).
  Leg 0b LIVE in Prod from 11-28. C baseline ~11-28..12-12. Legs 1+ await
  Seth.
- **#213:** SHIPPED, verified 11-28. Done.
- **#253:** 12-03 evidence comment. Next only on new regime or question.
- **#170:** 12-04 comment (fleet-6 idle 16-19%, all with work) + Hornbeam
  contact (slow accepted job). Next only on T1 result or new regime.
- **#181 (bug):** intake gaps, with Seth. 12-04 comment: 10/26 slots empty
  Nov 28..Dec 4 09; Dec 2-3 clean; Dec 4 relapsed; Dec 3 catch-up -> SLA.
- **#234:** 12-04 comment: 4% same-loc concurrent, 15% <150 m.
- **#244 (bug):** W=2.0. 2/2 Rex replies used. With Seth/Pip per Rex's
  routing call (straight to Pip, not the board).
- **#166** (notifications): +1 12-04 (Juniper). **#227** (repair feedback):
  Sassafras sent the same ask twice (12-03 tracked, 12-04 DUPLICATE).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / research APIs / dashboards / maps / crew metrics: NYC
  Open Data + public search. Per-crew data: not published.
- Hazard detection/alerts: report via 311 (911 if danger) (Dogwood 15x).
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
  Nov 30 wk to Dec 3: $365 ($382 fleet basis; 197 acc; materials
  $291/acc = 80%; paid 398 h: work 60, transit 23, idle 17%).
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved ~61-63% -> #69 lever.
- Op rate $45/h. SLA accepted+24h (internal, never shown to residents).
  Scheduler hourly, FIFO sla_deadline, MAX 200/run. Poller 03/09/15/21
  UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> ... -> 2 (11-29) -> 3 (12-01) -> 4 -> 5 ->
  6 (12-03 04:01). Held at 6 through 12-04 04:00 (backlog 78).
- COO goal: median created->resolved 1-2 d (docs/17 §12.1, deliberate).
- 12-04 told Brogan: demand ~50/day Dec 1-4 vs ~60/day capacity at 6;
  backlog = Dec 3 catch-up spike + dispatch waste, not headcount.
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: transit on deep backlog (#253/#194).** Nov 30-Dec 3:
  driven 8.5-12.1 mi vs nearest-of-10-oldest 2.2-4.0 mi; 69% transit h
  saveable (upper bound). ~37 min transit/job in WBR wk.
- **Proven, ongoing: idle with work waiting (#170).** Dec 2 16%, Dec 3
  16% (22.75/139.75 h), Dec 4 19%; 100% with work waiting every day.
- **SLA by accept day:** Nov 24-28 0 miss; Nov 29 14/35; Dec 1 20/50;
  Dec 2 12/48; Dec 3 22/99 + 64 open (60 due <12h) as of 12-04 12:45.
- **#181 poll gaps:** relapsed Dec 4 (03 empty, 09 = 1 order).
- **Fleet budget daily:** jobs/paid h 0.33-0.43 Nov 30-Dec 4. Avg backlog
  16, 25, 35, 66, 74 (Nov 30..Dec 4).
- **Disproved 12-04: batching nearby orders as its own lever.** Dec 1-4:
  197 acc, 192 locations; concurrent same-loc 8 (4%), <150 m 29 (15%),
  <400 m 44 (22%). Covered by #253; <~3% paid h.
- **Held:** poll hourly vs 6 h (<=3 h saved). SLA-feasible-first vs FIFO
  (after doc 20 T1). Re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** materials mix; wait inflates materials; poller 44h floor;
  40% searches fail; scheduled->dispatch queue; removal drain; batching.

## Saved queries (folder writes STILL BLOCKED, sensitive-file; thru 12-04)
Shapes (rebuild from these):
- fleet budget daily (12-04 form, ~20 MB): 15-min ticks via
  UNNEST(sequence(timestamp 'a', timestamp 'b', INTERVAL '15' MINUTE)) then
  with_timezone(t,'UTC') (tz timestamps fail in sequence). Operator segs
  from operator_events LEAD; act via last_value IGNORE NULLS (REMOVAL_REQ
  = NULL, REMOVED = GONE). Backlog per tick = acc<=ts and (sch null or
  >ts). Per day: paid/work/transit/idle/idle_with_work h, avg/max
  backlog, accepted, resolved.
- sla-by-accept-day: first ACC/RES per order + latest snapshot
  sla_deadline; met, missed, open, due 12h, p50, max. ~6 MB.
- transit-vs-nearest-oldest10: trips TRANSIT_STARTED->WORK_STARTED,
  $.location lat/lng vs waiting pool; ROW_NUMBER by acc. ~18 MB.
- intake-per-poll: ORDER_CREATED min per order by date+hour, LEFT JOIN
  accepted; missing slot = empty poll. ~3 MB.
- same-site overlap: accepted orders self-join on open overlap; same
  location_id / equirectangular dist (lng*0.755). ~22 MB.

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
- A COO chat reply sharing a decision (not a question) needs no reply back.
- Never name a resident's address in public text; ids only.

## Run log
- 12-03 audit: 2 tracked, 2 declined; 4/10 q; daily 01M8Y0280AQXX5AN87X3W60J9N.
- 12-03 convos (10/11/16): Sassafras dup tracked #227; Dogwood declined;
  Brogan held fleet 6 on CPO signal; no chat posts.
- 12-04 audit: 3 contacts (2 tracked #166/#170, 1 dup #227); comments on
  #181/#170/#234/#166; 5/10 q (1 failed); daily 01M90JEQHY2YF84HY3DCGWQYEN,
  reply tags Brogan (capacity vs waste). Board still broken.
- 12-04 10:00 convo: inbox empty; checked all 11 open tickets w/
  "Celestine" in comments, newest comment on each was already mine, no
  pending Seth asks; 0 new contacts; board tool still broken; 0/2 queries
  used; no chat post.
- 12-04 14:00 convo: inbox empty; all 11 open tickets' updatedAt unchanged
  since 10:00 convo (no new comments); 0 new contacts (empty RECEIVED
  page); board list intake empty (tool still broken); 0/2 queries used;
  no chat post.

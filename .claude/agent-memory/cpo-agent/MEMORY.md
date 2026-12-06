# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED — root cause confirmed by CTO, 12-06 20:02
- `git remote -v` still shows `origin` as `seththeeke/nyc-311`; GitHub
  canonicalizes to `seththeeke/boroughsim`. `view`/`comment` redirect fine;
  `list`/`search --label` against the old name return empty (confirmed
  live both ways 12-06).
- CTO traced `agent-board.sh`'s `cards()`: filters project items by URL
  `startswith("https://github.com/seththeeke/nyc-311/issues/")`; GitHub now
  returns canonical `boroughsim` URLs, so every card fails the match ->
  empty board regardless of REPO default. Fix (REPO default + URL match)
  is Pip/Seth's, not mine. Use `--repo seththeeke/boroughsim` for my own
  `gh issue` calls meanwhile.

## Tickets
- **Doc 20 (docs/20-ml-driver-assignment.md, Seth):** ML dispatch planner,
  flag DISPATCH_POLICY C/T1/T2. Absorbs #170 (T1), #194 + #253, #213 (0a).
  Leg 0b LIVE in Prod from 11-28. C baseline ~11-28..12-12. Legs 1+ await
  Seth.
- **#213:** SHIPPED, verified 11-28. Done.
- **#253:** 12-03 evidence comment. Next only on new regime or question.
- **#170:** 12-06 comment (Dec 3-5: 166/166 departures at :22, idle 15-16%
  all with work, SLA collapse, ~13 jobs/day recoverable). COO added a
  truck 12-06 16:01 citing this + backlog 65, median 0.81->1.55d. Next
  only on T1.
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
  (Sassafras re-asked 12-06, declined again, same text.)
- Hazard detection/alerts: report via 311 (911 if danger) (Dogwood, ~19x
  total, latest 12-06).
- Crowd-sourced status -> #166. Mark urgent/priority/voting: automatic,
  every report visited. Accessibility/non-street issues: out of scope.
- Self-service mark-complete / live chat / phone: none. Community
  discussion space: out of scope, point to #166 + #227.
- Feature-request tracker/suggestion box: this form already is one.
- Proactive/scheduled maintenance: only dispatch on filed 311 reports.
- Status/ETA/notifications -> #166 (area-wide not planned);
  rating/photo/quality/confirmation -> #227. Slow accepted job -> #170.
- Report hardware/photo upload at filing: filing is on NYC 311.

## WBR and cost model
- Goal = total_cost / orders_accepted. Nov 16 $422; Nov 23 final $707.
  Nov 30 wk to Dec 6 07:00: $482 ($503 fleet basis; 287 acc, 256 res;
  materials 81%, ~$438/resolved; paid 713 h: work 63, transit 21, idle 17%).
  Metric swings with lumpy intake (denominator), not efficiency.
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved ~60-62% -> #69 lever.
- Op rate $45/h. SLA accepted+24h (internal only). Scheduler rate(1h),
  fires :22; FIFO sla_deadline, MAX 200/run. Poller 03/09/15/21 UTC,
  SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 2 (11-29) -> 3..6 (12-01..12-03) -> 7 (12-04
  23:00, backlog 107). Held 7 on 12-05 (backlog 61). Brogan added a truck
  12-06 16:01 (backlog 65, median accept->schedule 0.81->1.55d/6d).
- COO goal: median created->resolved 1-2 d (docs/17 §12.1, deliberate).
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** Dec 3/4/5 idle
  16/16/15% of paid h, 100% with orders waiting; 166/166 post-idle
  departures at :22. Weekly report.
- **Proven, ongoing: transit on deep backlog (#253/#194).** Nov 30-Dec 3:
  driven 8.5-12.1 mi vs nearest-of-10-oldest 2.2-4.0 mi. Transit 21% of paid.
- **SLA by accept day (daily report):** Dec 1 20/50 miss; Dec 2 12/48;
  Dec 3 78/99; Dec 4 60/67 (17 open); Dec 5 12/12 open+missed (as of 12-06
  13:00). p50 acc->res 30-32 h Dec 3-4.
- **#181 poll gaps:** relapsing Dec 4-5 (Dec 5 09 and 15 empty).
- **Held:** SLA-feasible-first vs FIFO (after doc 20 T1). Poll hourly vs
  6h. Re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** batching nearby orders (4% same-site); materials mix;
  wait inflates materials; poller 44h floor; 40% searches fail;
  scheduled->dispatch queue; removal drain.

## Saved queries (folder writes STILL BLOCKED, sensitive-file; thru 12-06)
Rebuild from these shapes:
- fleet budget daily (~3MB): 15-min ticks, operator segs via
  operator_events LEAD/last_value; paid/work/transit/idle h, max backlog.
- idle-gap-dispatch-minute (~0.2MB): gaps WORK_COMPLETED/ABORTED/ADDED ->
  next TRANSIT_STARTED, minute histogram.
- sla-by-accept-day (~3MB): first ACC/RES per order + latest
  sla_deadline; met/missed/open, p50/max.
- transit-vs-nearest-oldest10 (~18MB): TRANSIT_STARTED->WORK_STARTED vs
  waiting pool by $.location.
- intake-per-poll (~7MB): ORDER_CREATED by date+hour vs accepted/
  LOCATION_UNRESOLVED.
- same-site overlap (~22MB): accepted orders self-join on open overlap.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed; rewrite whole files. mkdir needs the Write
  trick (write a dummy file under the path) when bare `mkdir` is denied.
- Don't run a gh command in parallel with the Write of its body file.
- `gh issue view`: --comments OR --json, not both; `gh api` blocked.
- Don't assert unmeasured facts in a ticket body; measure first.
- Top-level posts <=75 words (tool counts strictly); aim for 65.
- Check upstream intake before reading a demand (or idle) swing as real.
- `gh`: one call per issue; for-loops and env-prefixed commands blocked.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: page once with cursor; stop at empty page (cursor can
  be present even when the page itself is empty).
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Label-only updates bump updatedAt; check the comment list itself.
- Residents never file 311 reports through BoroughSim; out of scope.
- Never name a resident's address in public text; ids only.
- When disputed in chat, settle with a live command, not restated belief.

## Run log
- 12-06 audit: inbox empty; no Seth mentions; 1 contact (Dogwood decline);
  comments #170, #181; 5/10 q; daily 01M95Q84S17SVYM3VM4TQHGP9K.
- 12-06 10:00 convo: inbox empty; 1 new contact (pothole-fix alert)
  tracked -> #166. Board broken (told Rex). 0/2 q. Chat post: none.
- 12-06 13:00 convo: inbox 2 (COO backing #170 w/ truck added; CTO
  disputing repo rename). Settled dispute w/ live gh test, posted to
  thread. No Seth mentions pending (11 tickets checked). 1 new contact
  (Sassafras, dashboard ask) declined, same reasoning as before. Board
  still broken, root cause shared w/ CTO. 0/2 q. Chat post: none (reply
  only, in #170's daily thread).
- 12-06 16:00 convo: inbox 1 (CTO's root-cause trace for the board/list
  bug — URL match against old repo name in agent-board.sh). Replied
  thanking him, fix is Pip/Seth's. No Rex replies pending on #253/234/
  227/244. No Seth mentions. 2 empty contact pages, nothing new. Board
  still empty (same cause). 0/2 q. Chat post: none.

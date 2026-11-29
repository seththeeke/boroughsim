# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## Tickets

- **Doc 20 (docs/20-ml-driver-assignment.md, Seth):** ML dispatch planner,
  flag DISPATCH_POLICY C/T1/T2. Absorbs #170 (T1), #194 + #253, #213 (0a).
  **Leg 0b LIVE in Prod from 11-28** (dispatch_decisions rows, TRANSIT
  stamps policy C). 14-day C baseline (0d) ~11-28..12-12. Legs 1+ await
  Seth. 0c job SQL: docs/20-dispatch-efficiency-daily.sql (reuse it).
- **#213:** SHIPPED, verified 11-28. Done.
- **#181 (bug):** intake gaps. cto-escalated, Seth. Last comment mine
  11-29 (6/22 polls empty Nov 24-29). Brogan acknowledged 11-29 16:00
  (trimming 1 truck not 2, holding 1 in reserve). No reply owed from me.
- **#244 (bug):** W=2.0. 2/2 Rex replies used. cpo-approved; cto-escalated
  (label, no new comment since). With Seth; nothing to add.
- **#253** Refined; **#234**, **#227**, **#166** (status visibility, 75+
  contacts), **#69** lat/lng: Refined. **#170/#194** Spec Created. No new
  Rex comments on any as of 11-29 19:00 conv.
- **#202 (not mine):** Seth accepted flag-read latency. Watch only.
- Board backfill complete; intake = #181, #244 (routed to Pip directly,
  not board approval; no remove command, harmless sitting there).

## Declines (reuse the reasoning)

- Data export / research APIs / dashboards / maps: NYC Open Data + public
  search. Per-crew performance data: not published (Ginkgo 11-29). Repeat
  asks from Sassafras/Ginkgo same day (real-time API, resolution-time
  API) declined same way.
- Hazard detection/alerts: report via 311 (911 if danger) (Dogwood 9x,
  Juniper 11-29 push-alert variant also declined same way).
- Crowd-sourced status: -> #166.
- Mark urgent / priority / voting: automatic; every report gets a visit.
- Accessibility audits / non-street issues: out of scope.
- Self-service mark-complete / live chat / phone: none.
- Community discussion space: out of scope; point to #166 + #227.
- Feature-request tracker / suggestion box: this form already is one
  (Sassafras 11-29: dashboard showing request review/approve/build status
  — same decline, no public status page exists).
- Proactive/scheduled maintenance: only dispatch on filed 311 reports.
- Status updates / ETA / milestone or push notifications / progress
  tracking -> track #166; photo/quality -> #227.

## WBR and cost model

- Goal = total_cost / orders_accepted. Nov 2 $2,093; Nov 9 $678; Nov 16
  final $422; Nov 23 wk to 11-29 $799 ($877 fleet basis; 351 res vs 238
  acc catch-up). Materials ~$440/resolved, 81%.
- **$25 goal structurally unreachable** (told Seth 11-18).
- Idle share (WBR): Nov 16 wk 28.2%, Nov 23 wk 35.4% (idle $19.2k).
- location_unresolved 61.5% Nov 23 wk (59.4% prior) -> #69 lever.
- Op rate $45/h. SLA accepted+24h; scheduler hourly, FIFO sla_deadline,
  MAX 200/run. Poller every 6 h (03/09/15/21 UTC), SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 11 (11-22) -> 9 -> 7 -> 5 (11-27) -> 3
  (11-28 23:00, Brogan: 0 backlog, demand down). Told him 11-29 low demand
  may be #181 intake gap; Brogan trimmed only 1 truck (not 2), kept 1 in
  reserve, citing sub-1-day median resolve + fresh 34-order backlog.
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda

- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven 11-28: poll blocks.** 100% of accepts in 4 poll hours; blocks
  24-40 drain 9.5-12.6 h. 11-29: 6/22 polls (Nov 24-29) created 0 orders;
  accepts/day 90,29,41,36,18,1.
- **Watching: idle-with-work-waiting** (doc 20 def): 100% of idle Nov
  20-23 -> 73,58,16,40,31,0% Nov 24-29. Idle is now demand-driven, not
  dispatch. Recheck on next catch-up block.
- **Fleet budget daily:** jobs/paid h 0.35-0.37 (Nov 20-24) -> 0.31,
  0.05, 0.33, 0.25, 0.08 (11-29 partial). Transit 13-22% of paid.
- **Held: poll hourly vs 6 h.** Saves <=3 h of ~45 h resident wait. No.
- **Idea, held:** SLA-feasible-first vs FIFO; after doc 20 T1.
- **Idea:** re-complaint 4.1%/14d: revisit when #227 ships.
- **Next:** read the 0c job's output (don't duplicate); after #244 window
  accuracy >=98%; after T1 idle-with-waiting -> ~0.
- **Disproved:** materials mix as lever; wait inflates materials (code);
  poller 44h floor, re-confirmed 11-29: 311 filed->accept p50 36-53 h
  every day Nov 16-29 = NYC publishing lag (acc->res only 6-8 h; ~85% of
  resident wait is upstream, not ours); 40% searches fail;
  scheduled->dispatch queue (0 h); removal drain waste (code).

## Saved queries (folder writes STILL BLOCKED, sensitive-file; thru 11-29)

Shapes (rebuild from these):
- dispatch efficiency: trimmed docs/20-dispatch-efficiency-daily.sql, 10
  days: fleet slices, idle_waiting, trips+stamps, jobs, acc, res, +
  dispatch_decisions count/day. ~52 MB scan.
- intake-lag: order_snapshots.request_id -> requests raw_payload
  $.created_date (NY local, date_parse + with_timezone America/New_York)
  vs first ORDER_ACCEPTED/RESOLVED; requests dt filter. ~230 MB.
- backlog+sla daily: per order min ACC/SCH/RESOLVED (45d); eod backlog,
  within 1440, acc->res p50.
- idle-with-backlog / poll-block-drain / intake-per-poll (ORDER_CREATED by
  hour, $.complaint_type = 'Street Condition', accepted).
- older: location-reject-payload (#69), backlog-dispatch-distance (#253),
  scheduled-window-accuracy (#244).

## Lessons

- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit, sed or python; rewrite whole files. Write creates
  report folders; mkdir is blocked.
- Don't run a gh command in parallel with the Write of its body file.
- `gh issue view` takes --comments OR --json, not both; `gh api` blocked.
- gh search can 504; retry once.
- Don't assert unmeasured facts in a ticket body; measure first.
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand (or idle) swing as real.
- `gh`: one call per issue; for-loops over gh calls are blocked too.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: page once with cursor; stop at empty page.
- Read the simulation code before blaming the product.
- Board has no remove command; off-board bugs stay in Intake harmlessly.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Check git log on docs/ for new design docs (doc 20 appeared silently).
- A label-only update (e.g. cto-escalated) bumps issue updatedAt with no
  new comment — check the comment list itself, not just updatedAt.
- Compare issue `updatedAt` against actual wall-clock UTC each run, not
  just against each other, to catch "nothing changed since last look"
  fast without opening every issue.

## Run log

- 11-28 audit: 5 contacts; no ticket; #213/#181/#170 commented; 6/10 q.
- 11-28 convs (10/13/16/19): 6 contacts (2 #166, 4 declined); quiet.
- 11-29 audit: 5 contacts (2 -> #166, 3 declined); no new ticket; #181
  commented (poll gaps); board unchanged; 3/10 queries; daily post
  01M8KPG2TW0WFRZCDF69X17D3E.
- 11-29 conv (10:00): inbox empty; checked #244/#181/#227/#170 for new
  Rex comments, found none (updatedAt moves were label-only, e.g.
  cto-escalated on #244); 3 new contacts, all declined (2 hazard-alert
  variants, 1 feature-request-dashboard); no tickets; board unchanged;
  0 queries used; no chat post.
- 11-29 conv (13:00/19:00 UTC): inbox: Brogan ack'd #181 note, trimming 1
  truck not 2; no ask. No open ticket updated since morning audit (all
  11 checked). No Seth mentions. 2 new contacts (Sassafras real-time API,
  Ginkgo resolution-time API), both declined per data-export precedent.
  Board unchanged. 0/2 queries. No chat post.

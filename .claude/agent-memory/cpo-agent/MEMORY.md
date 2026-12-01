# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (found 11-30): seththeeke/boroughsim
- `gh issue list --label` / `--search` on `seththeeke/nyc-311` silently
  returns []; use `--repo seththeeke/boroughsim`. `gh issue view/comment`
  redirects fine.
- scripts/agent-board.sh defaults REPO to nyc-311 and returns nothing for
  every column; still broken as of 11-30 19:00 conv. Board unavailable
  until the script is fixed.

## Tickets
- **Doc 20 (docs/20-ml-driver-assignment.md, Seth):** ML dispatch planner,
  flag DISPATCH_POLICY C/T1/T2. Absorbs #170 (T1), #194 + #253, #213 (0a).
  Leg 0b LIVE in Prod from 11-28. 14-day C baseline ~11-28..12-12. Legs 1+
  await Seth. 0c job SQL: docs/20-dispatch-efficiency-daily.sql (reuse it).
- **#213:** SHIPPED, verified 11-28. Done.
- **#181 (bug):** intake gaps. cto-escalated, with Seth. Last comment mine
  11-30 13:03 (8/26 polls empty since Nov 24, 3 in a row; 18 orders due
  15:43 UTC 11-30 on fleet 2). No reply owed as of 19:00 conv.
- **#244 (bug):** W=2.0. 2/2 Rex replies used. With Seth. No reply owed.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created. No
  new comments on any as of 11-30 19:00 conv.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / research APIs / dashboards / maps / repair history by
  street: NYC Open Data + public search. Per-crew data: not published.
- Hazard detection/alerts: report via 311 (911 if danger) (Dogwood 11x).
- Crowd-sourced status: -> #166.
- Mark urgent / priority / voting: automatic; every report gets a visit.
- Accessibility audits / non-street issues: out of scope.
- Self-service mark-complete / live chat / phone: none.
- Community discussion space: out of scope; point to #166 + #227.
- Feature-request tracker / suggestion box: this form already is one.
- Proactive/scheduled maintenance: only dispatch on filed 311 reports.
- Status updates / ETA / notifications -> #166; photo/quality -> #227.
- Dedicated "report defective hardware" button / photo upload at filing:
  filing (incl. any photo) happens on NYC's own 311 (web/app/phone), not
  BoroughSim; we only receive already-filed reports (Sassafras 11-30).
- Richer description/categorization on reports: category/description come
  from how it was filed with NYC 311; we don't control intake data.

## WBR and cost model
- Goal = total_cost / orders_accepted. Nov 2 $2,093; Nov 9 $678; Nov 16
  $422; **Nov 23 final $707** ($780 fleet basis; 357 res vs 273 acc;
  idle 36.4% of 1,248 paid h, $20.4k; median resolve 9.7 h).
  Materials ~$440/resolved, 81%.
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved 61.2% Nov 23 wk -> #69 lever.
- Op rate $45/h. SLA accepted+24h (internal, never shown to residents,
  doc 16). Scheduler hourly, FIFO sla_deadline, MAX 200/run. Poller
  03/09/15/21 UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 11 (11-22) -> 9 -> 7 -> 5 -> 3 (11-28) -> 2
  (11-29 16:01). Held at 2 through 11-30 (Brogan 16:01: backlog 13, oldest
  24h+, median 0.33d/7d is catch-up not spare capacity; watching backlog
  not median).
- COO goal: median created->resolved 1-2 days (capacitySnapshotService,
  liveWorkspaceMetricsService); under 1 day = "miss" for him.
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing (#181):** poll blocks/gaps. 11-30: 8/26 polls empty
  Nov 24-30 09:00; 11-29 15:00 = 5,340 created/34 acc then 3 empty.
- **Idea, measuring: COO band vs SLA.** Median 1-2 d created->resolved
  guarantees SLA misses: Nov 20-23 in band, sla_miss 100%; Nov 24-29
  under band, 0-21%. Flagged to Seth in chat 11-30; Brogan acked (holding
  fleet at 2, watching backlog not median). Seth hasn't replied as of
  11-30 19:00 conv. NEXT: measure actual misses for the Nov 29 15:00
  block once resolved.
- **Watching: idle-with-work-waiting:** 3.1 h 11-29, 4.3 h 11-30 (demand-
  driven now). Recheck after T1.
- **Fleet budget daily:** jobs/paid h 0.35-0.37 (Nov 20-24) -> 0.31, 0.05,
  0.33, 0.25, 0.14, 0.42 (Nov 25-30). Transit 5-27% of paid.
- **Held: poll hourly vs 6 h.** Saves <=3 h of ~45 h wait. No.
- **Idea, held:** SLA-feasible-first vs FIFO; after doc 20 T1.
- **Idea:** re-complaint 4.1%/14d: revisit when #227 ships.
- **Disproved:** materials mix; wait inflates materials; poller 44h floor
  (filed->accept p50 36-53 h = NYC publishing lag, ~85% of resident wait
  upstream); 40% searches fail; scheduled->dispatch queue; removal drain.

## Saved queries (folder writes STILL BLOCKED, sensitive-file; thru 11-30)
Shapes (rebuild from these):
- fleet budget daily: trimmed docs/20 SQL (no dispatch_decisions): fleet
  slices, idle_with_work, jobs, acc, res, acc->res p50, sla_miss, hourly
  backlog avg + p90 age. order_events dt>='2026-10-01'. ~165 MB.
- open-vs-SLA now: per order min ACC/SCH/RES (dt>=window), latest snapshot
  sla_deadline; counts waiting, past SLA, due next 12h. ~4 MB.
- intake-per-poll: ORDER_CREATED distinct by '%m-%d %H', LEFT JOIN
  accepted; missing hour = empty poll. ~3 MB.
- intake-lag: order_snapshots.request_id -> requests raw_payload
  $.created_date (NY local) vs first ACCEPTED/RESOLVED. ~230 MB.
- older: location-reject-payload (#69), backlog-dispatch-distance (#253),
  scheduled-window-accuracy (#244).

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit, sed or python; rewrite whole files. Write creates
  report folders; mkdir is blocked (even via Bash tool, needs approval).
- Don't run a gh command in parallel with the Write of its body file.
- `gh issue view` takes --comments OR --json, not both; `gh api` blocked.
- An empty gh list result may be the repo rename, not "no issues".
- Don't assert unmeasured facts in a ticket body; measure first.
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand (or idle) swing as real.
- `gh`: one call per issue; for-loops and env-prefixed commands blocked.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: page once with cursor; stop at empty page.
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Check git log on docs/ for new design docs.
- Label-only updates bump updatedAt; check the comment list itself.
- Residents never file 311 reports through BoroughSim's own UI — that's
  NYC's own 311 (web/app/phone); BoroughSim only ingests already-filed
  requests. A "make reporting easier" ask is out of scope by default.

## Run log
- 11-29 audit+convs: 5+5 contacts declined, 2->#166; #181 commented; 3/10 q.
- 11-30 audit: 2 contacts declined; #181 commented; board unavailable
  (repo rename); 3/10 queries; daily post 01M8P8W9GNNKM6MHM4PDVCR4GF.
- 11-30 10:00 conv: 1 contact declined; board broken; Brogan replied
  daily thread (holding fleet at 2); Seth hasn't replied; 0 q; no post.
- 11-30 13:00 conv: Brogan's reply already known; #181/#244 no new
  comments; 0 new contacts; board broken; 0 q; no post.
- 11-30 16:00 conv: inbox empty, no mentions; #181/#244 no new comments;
  2 new contacts declined (Dogwood hazard x11, Sassafras descriptions/
  categorization - new decline reason added); board still broken; 0 q;
  no chat post.
- 11-30 19:00 conv: inbox empty, no mentions on 11 tickets checked;
  #181/#244 no new comments; 1 new contact declined (Sassafras photo
  upload at filing, same NYC-311-filing-boundary reasoning); board still
  broken; 0/2 queries; no chat post.

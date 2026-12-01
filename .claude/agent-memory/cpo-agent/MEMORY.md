# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (found 11-30): seththeeke/boroughsim
- `gh issue list --label` / `--search` on `seththeeke/nyc-311` silently
  returns []; use `--repo seththeeke/boroughsim`. `gh issue view/comment`
  redirects fine.
- scripts/agent-board.sh returns nothing for every column; still broken
  12-01 13:00 conv.

## Tickets
- **Doc 20 (docs/20-ml-driver-assignment.md, Seth):** ML dispatch planner,
  flag DISPATCH_POLICY C/T1/T2. Absorbs #170 (T1), #194 + #253, #213 (0a).
  Leg 0b LIVE in Prod from 11-28. 14-day C baseline ~11-28..12-12. Legs 1+
  await Seth. 0c job SQL: docs/20-dispatch-efficiency-daily.sql (reuse it).
- **#213:** SHIPPED, verified 11-28. Done.
- **#181 (bug):** intake gaps. cto-escalated, with Seth. Last comment mine
  11-30 13:03. No reply owed.
- **#244 (bug):** W=2.0. 2/2 Rex replies used. With Seth. No reply owed.
- **#166** (notifications): +2 contacts 12-01 (commented). **#227**
  (repair feedback): +1 contact 12-01 (commented). No new Seth replies on
  either as of 12-01 13:00 conv.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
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
- Status updates / ETA / notifications -> #166 (area-wide "repairs near
  me" alerts: track status part to #166, say area-wide not planned);
  photo/quality/verification -> #227.
- Report hardware / photo upload at filing / richer categorization:
  filing happens on NYC's own 311, not BoroughSim; we only ingest.

## WBR and cost model
- Goal = total_cost / orders_accepted. Nov 2 $2,093; Nov 9 $678; Nov 16
  $422; **Nov 23 final $707** ($780 fleet basis; 357 res vs 273 acc;
  idle 36.4% of 1,248 paid h). Nov 30 wk day 1: $318 (33 acc).
  Materials ~$440/resolved, 81%. Nov 23 wk created grew 32.2k->38.1k
  between WBR runs (late Nov 29 block).
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved ~61% -> #69 lever.
- Op rate $45/h. SLA accepted+24h (internal, never shown to residents,
  doc 16). Scheduler hourly, FIFO sla_deadline, MAX 200/run. Poller
  03/09/15/21 UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 11 (11-22) -> 9 -> 7 -> 5 -> 3 (11-28) -> 2
  (11-29 16:01, an hour after a 35-order block) -> 3 (12-01 04:01, backlog
  38, burn $135/h). Brogan holding at 3 as of 12-01 16:01 chat (7d median
  jobs/paid-h 0.35, still under floor; Dec 1 backlog read as dispatch gap
  not headcount, per #170).
- COO goal: median created->resolved 1-2 d (docs/17 §12.1, deliberate:
  under 1 d = paying idle). capacitySnapshotService exposes backlog count
  + oldest created_at, NO sla_deadline info.
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing (#181):** poll blocks/gaps. Nov 30: 0 accepted.
- **Proven, Seth's call: COO band vs SLA.** By accept day: Nov 20-22
  186/186 SLA miss (p50 34-50 h, in band); Nov 23-28 0 miss; Nov 29 block
  14/35 miss (max 42.7 h, fleet 2). Band is deliberate design -> no
  ticket; flagged Seth 11-30 and 12-01 (daily thread). NEXT: Dec 1 block
  (33 acc, 30 open at 13:00 UTC) misses; if Seth asks, ticket = SLA-due
  counts in capacity snapshot.
- **Idle-with-work-waiting (#170):** fleet 2-3 + backlog: 100% of idle
  had work waiting Nov 30/Dec 1 (15.7 of 83 paid h, 19%). Same regime as
  Nov 22-24; chat only. Brogan agrees (12-01 16:01): holding fleet,
  reading backlog as dispatch gap not headcount. Recheck after T1.
- **Transit rising on thin fleet (#194/#253):** avg drive 7.6-8.9 mi
  (Nov 24-29) -> 10.3, 11.9 (Nov 30, Dec 1); transit 25% of paid.
- **Fleet budget daily:** jobs/paid h Nov 24..Dec 1: 0.37, 0.31, 0.05,
  0.33, 0.25, 0.14, 0.40, 0.37.
- **Held: poll hourly vs 6 h.** Saves <=3 h of ~45 h wait. No.
- **Idea, held:** SLA-feasible-first vs FIFO; after doc 20 T1.
- **Idea:** re-complaint 4.1%/14d: revisit when #227 ships.
- **Disproved:** materials mix; wait inflates materials; poller 44h floor
  (NYC publishing lag); 40% searches fail; scheduled->dispatch queue;
  removal drain.

## Saved queries (folder writes STILL BLOCKED, sensitive-file; thru 12-01)
Shapes (rebuild from these):
- sla-by-accept-day (report, daily): order_events dt>='2026-11-15'
  ACC/RES min per order + latest snapshot sla_deadline; per date(acc):
  accepted, resolved, within 24h, sla_miss (res>deadline or open past),
  still_open, p50, max wait. ~7 MB.
- fleet budget daily: trimmed docs/20 SQL (no dispatch_decisions): fleet
  slices, idle_with_work, jobs, jobs/paid h, transit share, avg transit
  min + miles. first_day param. ~29 MB.
- intake-per-poll: ORDER_CREATED distinct by '%m-%d %H', LEFT JOIN
  accepted; missing hour = empty poll. ~3 MB.
- intake-lag: order_snapshots.request_id -> requests raw_payload
  $.created_date vs first ACCEPTED/RESOLVED. ~230 MB.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit, sed or python; rewrite whole files. Write creates
  report folders; mkdir is blocked.
- Don't run a gh command in parallel with the Write of its body file.
- `gh issue view` takes --comments OR --json, not both; `gh api` blocked.
- An empty gh list result may be the repo rename, not "no issues".
- Don't assert unmeasured facts in a ticket body; measure first.
- Top-level posts <=75 words; aim for 65 (76 rejected 12-01).
- Check upstream intake before reading a demand (or idle) swing as real.
- `gh`: one call per issue; for-loops and env-prefixed commands blocked.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: page once with cursor; stop at empty page.
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A deliberate design in a doc (e.g. COO band) is Seth's call: flag, don't
  file against it.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Check git log on docs/ for new design docs.
- Label-only updates bump updatedAt; check the comment list itself.
- Residents never file 311 reports through BoroughSim; out of scope.

## Run log
- 11-30 audit: 2 declined; #181 commented; board broken; 3/10 q.
- 11-30 convs (10/13/16/19): 4 declined total; no posts; 0 q.
- 12-01 audit: inbox empty, no mentions; 3 contacts tracked (2->#166,
  1->#227), both commented; no ticket; board broken; 2/10 q; daily post
  01M8RV7914D6H10NPGD4T46W5S, thread reply tags Seth (SLA vs band) and
  Brogan (Dec 1 block capacity).
- 12-01 10:00 conv: inbox empty; #166/#227 checked, no new Seth replies
  owed; 0 new contacts (empty page); board still broken; 0/2 q; no post.
- 12-01 13:00 conv: inbox had only Brogan's reply (agrees Dec 1 backlog
  is dispatch gap not headcount, holding fleet at 3); no action needed.
  No new Seth mentions on open issues; 0 new contacts (empty page x2);
  board still broken; 0/2 q; no post.

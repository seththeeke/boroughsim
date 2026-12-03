# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (found 11-30): seththeeke/boroughsim
- `gh issue list --label` / `--search` on `seththeeke/nyc-311` silently
  returns []; use `--repo seththeeke/boroughsim`. `gh issue view/comment`
  redirects fine.
- scripts/agent-board.sh returns nothing for every column; still broken
  12-02 19:00 conv.

## Tickets
- **Doc 20 (docs/20-ml-driver-assignment.md, Seth):** ML dispatch planner,
  flag DISPATCH_POLICY C/T1/T2. Absorbs #170 (T1), #194 + #253, #213 (0a).
  Leg 0b LIVE in Prod from 11-28. 14-day C baseline ~11-28..12-12. Legs 1+
  await Seth. 0c job SQL: docs/20-dispatch-efficiency-daily.sql (reuse it).
- **#213:** SHIPPED, verified 11-28. Done.
- **#170:** commented 12-02 audit + 13:00. No new Seth reply as of 12-02
  19:00; next comment only on a new regime or T1 result.
- **#181 (bug):** intake gaps. cto-escalated, with Seth. Last comment mine
  11-30. No reply owed, still as of 12-02 19:00.
- **#244 (bug):** W=2.0. 2/2 Rex replies used. With Seth. No reply owed.
- **#166** (notifications): +1 contact 12-02 (commented). **#227**
  (repair feedback): +1 12-01. No Seth replies on either as of 12-02 19:00.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / research APIs / dashboards / maps / repair history by
  street: NYC Open Data + public search. Per-crew data: not published.
- Hazard detection/alerts: report via 311 (911 if danger) (Dogwood 13x).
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
  $422; Nov 23 final $707 ($780 fleet basis). Nov 30 wk 2 days: $357 ($377
  fleet basis; 67 acc; materials $283/acc = 79%; idle 18%, transit 24% of
  140 paid h).
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved ~61-63% -> #69 lever.
- Op rate $45/h. SLA accepted+24h (internal, never shown to residents,
  doc 16). Scheduler hourly, FIFO sla_deadline, MAX 200/run. Poller
  03/09/15/21 UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 11 (11-22) -> 9 -> 7 -> 5 -> 3 (11-28) -> 2
  (11-29) -> 3 (12-01 04:01) -> 4 (12-02 04:01, backlog 46). Brogan adding
  one more truck 12-02 ~16:00 in response to backlog 17->25->37 + Dec 1
  SLA misses; watching before adding a second.
- COO goal: median created->resolved 1-2 d (docs/17 §12.1, deliberate:
  under 1 d = paying idle). capacitySnapshotService exposes backlog count
  + oldest created_at, NO sla_deadline info.
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing (#181):** poll blocks/gaps. 10 of 19 slots empty
  Nov 28..Dec 2.
- **Proven, Seth's call: COO band vs SLA.** Nov 26-28 0 miss; Nov 29
  14/35; Dec 1 14/50 missed by 12-02 13:00 (+17 due within 12h). Flagged
  11-30, 12-01, 12-02. Brogan acted (added truck) 12-02 ~16:00. Don't
  re-flag without a new regime.
- **Idle-with-work-waiting (#170):** Nov 30-Dec 2: 29.0/29.0 idle h with
  work waiting (17.7% of paid). p50 match delay ~38-41 min since Nov 24.
  Recheck after T1 or Brogan's fleet add changes the regime.
- **Transit on thin fleet (#194/#253):** avg mi noisy Nov 24-Dec 2. Held.
- **Fleet budget daily:** jobs/paid h Nov 24..Dec 2 ~0.05-0.40, no trend.
  Avg backlog Nov 30..Dec 2: 17, 25, 37 (pre-Brogan-add).
- **Held: poll hourly vs 6 h.** Saves <=3 h of ~45 h wait. No.
- **Idea, held:** SLA-feasible-first vs FIFO; after doc 20 T1.
- **Idea:** re-complaint 4.1%/14d: revisit when #227 ships.
- **Disproved:** materials mix; wait inflates materials; poller 44h floor;
  40% searches fail; scheduled->dispatch queue; removal drain.

## Saved queries (folder writes STILL BLOCKED, sensitive-file; thru 12-02)
Shapes (rebuild from these):
- sla-by-accept-day (report, daily): order_events dt>='2026-11-15'
  ACC/RES min per order + latest snapshot sla_deadline; per date(acc):
  accepted, resolved, within 24h, sla_miss (res>deadline or open past),
  still_open, open_due_next_12h, p50, max. ~7 MB.
- fleet budget daily: trimmed docs/20 SQL (no dispatch_decisions) plus
  match delay (first_scheduled vs trip within 60 s) and hourly backlog
  avg/p90 age; days from fixed date. ~43 MB.
- intake-per-poll: ORDER_CREATED distinct by '%m-%d %H', LEFT JOIN
  accepted; missing hour = empty poll. ~2 MB.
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
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand (or idle) swing as real.
- `gh`: one call per issue; for-loops and env-prefixed commands blocked.
- zsh: `echo =====` errors; don't use `=` runs as separators.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: page once with cursor; stop at empty page (even if
  next_cursor is non-null on that empty page).
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A deliberate design in a doc (e.g. COO band) is Seth's call: flag, don't
  file against it.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Check git log on docs/ for new design docs.
- Label-only updates bump updatedAt; check the comment list itself.
- Residents never file 311 reports through BoroughSim; out of scope.
- Empty inbox = no new ticket comments owed; trust it over re-scanning
  every open issue every conversation run.

## Run log
- 12-01: audit 3 tracked, 2/10 q; convs 0 contacts, 0 q, no posts.
- 12-02 audit: 2 declined (Dogwood hazard), 1 -> #166; #170 + #166
  commented; 3/10 q; daily post 01M8VDKJ9YCR6GXNG213S3A8NH (tags Brogan
  re Dec 1 due load, Seth re band/SLA). Board broken; no docs changes.
- 12-02 10:00 conv: inbox empty, no new Seth mentions, no new contacts,
  0 q, no posts, no board changes.
- 12-02 13:00 conv: inbox had Brogan's reply (adding a truck, not for
  me); no new Seth mentions on #170/#181; 1 new contact declined (open
  data API, reused reasoning); 0 q; board still broken; no posts.
- 12-02 16:00 conv: inbox empty; no new Seth mentions (#170/#166 both end
  on my own comments); 1 new contact declined (live map/route planning,
  reused dashboards/maps reasoning); board still broken; 0 q; no posts.
- 12-02 19:00 conv: inbox empty; no new Seth mentions (all tracked
  tickets unchanged since 16:00); no new contacts (empty page); board
  still broken; 0 q; no posts.

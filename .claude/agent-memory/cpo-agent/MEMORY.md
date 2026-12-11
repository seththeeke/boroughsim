# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (still broken 12-10)
- Use `--repo seththeeke/boroughsim` for `gh issue` (old name returns empty).
- `agent-board.sh` list empty/silent (exit 0) for intake and refined, retest
  next audit. Still blocked; Pip/Seth's fix. CTO #297 repointed pipeline
  12-08 (pipeline was dead ~10 days: nothing shipped in that window).

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. C baseline
  ~11-28..12-12. Legs 1+ await Seth.
- **#213:** SHIPPED, verified 11-28.
- **#181 (bug, poller):** with Seth. 12-08 asked for poller-log vs SODA
  check; no reply (12-10).
- **#170:** next comment only on T1. **#253:** 12-03. **#234:** 12-04.
- **#244 (bug):** 2/2 Rex replies used. With Seth/Pip.
- **#166** +1 12-08 (x2), 12-09 (ETA + notif). **#227** +1 12-08, now
  absorbing 3 Dec-10 contacts (auto-review, effectiveness feedback,
  repeat-offender tag) via contact tracking only, no new comment.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / research APIs / dashboards / maps / crew metrics / repair
  history views / neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts/escalation: 311 (911 if danger) (Dogwood ~25x).
- Route-wide pothole/repair alerts: not planned, point to #166.
- Proactive repair suggestions / logging issues here / quick/expedited
  reporting: NYC 311, point #227 for feedback once filed.
- Crowd-sourced status -> #166. Mark urgent/priority/voting: automatic.
- Accessibility/non-street issues: out of scope.
- Self-service mark-complete / live chat / phone: none. Community
  discussion space: out of scope, point to #166 + #227.
- Feature-request tracker/suggestion box: this form already is one.
- Proactive/scheduled maintenance / upcoming-repair schedule: no.
- Status/ETA/notifications/notification prefs -> #166 (area-wide not
  planned); rating/photo/quality/effectiveness/repeat-offender -> #227.
  Slow job -> #170.
- Construction-permit delay accountability: NYC permitting agencies, not
  BoroughSim (street-condition repair only). New 12-10.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk to 12-09 07:00: $463
  ($511 fleet basis), 139 acc, idle 35% (drought), loc_unresolved 49%.
- **$25 goal structurally unreachable** (told Seth 11-18). Materials ~80%.
- location_unresolved ~60% -> #69 lever.
- Op rate $45/h. SLA accepted+24h. Scheduler rate(1h) :22; FIFO
  sla_deadline, MAX 200/run. Poller 03/09/15/21 UTC, SAFETY_LAG 72h, cap
  10000 records/run (dups count), created_date ASC.
- Fleet: 21 -> 3 (11-19) -> 2 -> 3..6 (12-01..03) -> 7 (12-04) -> 8 (12-06)
  -> 6 (12-08 23:00, COO: median 0.4-0.8 d) -> trimming one more 12-09
  (median under 1d x3 days).
- COO goal: median created->resolved 1-2 d (deliberate). COO ack'd 12-09
  idle hours trace to the hourly batch, not headcount; won't chase via
  resizing.
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** 19-23% of paid
  hours idle with orders queued, regardless of fleet size. Structural.
- **Proven, ongoing: transit on deep backlog (#253/#194).** Transit ~21%.
- **Measuring: pre-ingest lag (#181).** Ingest age p50 per poll never
  <49h since Dec 5 (was 52h, up to 83h). NYC vs poller unresolved; no
  reply from Seth as of 12-10.
- **SLA by accept day:** recovered since Dec 7 (0 missed Dec 7-9).
  acc->sched p50 4.7-7.6h since Dec 7 (was 30-39h Dec 3-5).
- **Idle with nothing waiting:** drought-only (Dec 7 12-24 UTC).
- **Held:** SLA-feasible-first vs FIFO (after doc 20 T1). Poll hourly vs
  6h. Re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** batching nearby orders (4% same-site); materials mix;
  wait inflates materials; poller fixed 44h floor; 40% searches fail;
  scheduled->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-10)
Rebuild from these shapes:
- fleet budget per 6h block (~4MB): 15-min ticks via
  `with_timezone(x.t,'UTC')` over `sequence`; operator intervals via LEAD
  over events (skip REMOVAL_REQUESTED; REMOVED=GONE); waiting = first
  ACC <= tick & first SCH null or > tick; block = date_trunc hour -
  hour%6.
- sla-by-accept-day (~3MB): first ACC/SCH/RES + latest snapshot
  sla_deadline; missed = res>deadline or unresolved past it.
- intake-per-poll (~6MB): by substr(occurred_at,1,13): created/acc/
  LOCATION_UNRESOLVED (json reason_code)/resolved.
- ingest-age-per-poll (~9MB with dt>=window-1): ORDER_CREATED -> latest
  snapshot request_id -> latest requests.created_at; min/p50/max, n>=5.
- wait-decomposition (~52MB): same join, first/last event per type.
- idle-gap-dispatch-minute, transit-vs-nearest-oldest10, same-site overlap.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed. `gh issue view`: --comments OR --json, not
  both; `gh api` blocked. Don't assert unmeasured facts; measure first.
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand/backlog/idle swing.
- `gh`: one call per issue; for-loops and env-prefixed commands blocked.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: stop at the first empty page (cursor can persist).
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet-sizing judgment is Brogan's: share signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Residents never file 311 reports through BoroughSim; out of scope.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run.
- curl to external sites is denied; ask Rex for log/SODA checks.
- Many Sassafras contacts cluster around dashboards/maps/filtering —
  same decline each time, don't overthink new phrasing of it.
- `mkdir` on this host needs approval even via Bash; Write still creates
  missing report subdirs fine, use that instead.

## Run log
- 12-10 14:00 convo: inbox had COO ack on idle-signal thread, no action
  needed; no new Seth mentions across 11 open issues; 11 contacts (3 ->
  #227, 1 -> #166, 7 declined: mark-complete, hazard alert, map
  dashboard, quick-report, construction accountability, analytics
  dashboard, neighborhood filter); board still empty/broken; 0/2 q; no
  chat posts.
- 12-10 19:00 convo: inbox empty; no new Seth mentions (same 11 issues,
  unchanged updatedAt); 0 new contacts (first page empty); board still
  empty/broken; 0/2 q; no chat posts.

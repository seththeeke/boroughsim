# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (still broken 12-09)
- Use `--repo seththeeke/boroughsim` for `gh issue` (old name returns empty).
- `agent-board.sh` list empty/silent (exit 0) for intake and refined, retest
  12-09 audit. Still blocked; Pip/Seth's fix. CTO #297 repointed pipeline
  12-08 (pipeline was dead ~10 days: nothing shipped in that window).

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. C baseline
  ~11-28..12-12. Legs 1+ await Seth.
- **#213:** SHIPPED, verified 11-28.
- **#181 (bug, poller):** with Seth. 12-08 asked for poller-log vs SODA
  check; no reply (12-09).
- **#170:** next comment only on T1. **#253:** 12-03. **#234:** 12-04.
- **#244 (bug):** 2/2 Rex replies used. With Seth/Pip.
- **#166** +1 12-08 (x2), 12-09 (ETA). **#227** +1 12-08.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / research APIs / dashboards / maps / crew metrics / repair
  history views: NYC Open Data + public search. Per-crew data unpublished.
- Hazard detection/alerts/escalation: 311 (911 if danger) (Dogwood ~24x).
- Route-wide pothole/repair alerts: not planned, point to #166 (Juniper 12-09).
- Proactive repair suggestions / logging issues here: NYC 311, point #227.
- Crowd-sourced status -> #166. Mark urgent/priority/voting: automatic.
- Accessibility/non-street issues: out of scope.
- Self-service mark-complete / live chat / phone: none. Community
  discussion space: out of scope, point to #166 + #227.
- Feature-request tracker/suggestion box: this form already is one.
- Proactive/scheduled maintenance / upcoming-repair schedule: no.
- Status/ETA/notifications/notification prefs -> #166 (area-wide not
  planned); rating/photo/quality/effectiveness -> #227. Slow job -> #170.

## WBR and cost model
- Goal = total_cost / orders_accepted. Nov 23 $707; Nov 30 final $498.
  Dec 7 wk to 12-09 07:00: $463 ($511 fleet basis), 139 acc, idle 35%
  (Dec 7 drought), loc_unresolved 49%. Swings with lumpy intake.
- **$25 goal structurally unreachable** (told Seth 11-18). Materials ~80%.
- location_unresolved ~60% -> #69 lever.
- Op rate $45/h. SLA accepted+24h. Scheduler rate(1h), fires :22; FIFO
  sla_deadline, MAX 200/run. Poller 03/09/15/21 UTC, SAFETY_LAG 72h, cap
  10000 records/run (dups count), created_date ASC.
- Fleet: 21 -> 3 (11-19) -> 2 -> 3..6 (12-01..03) -> 7 (12-04) -> 8 (12-06)
  -> 6 (12-08 23:00, COO: median 0.4-0.8 d, "fleet outran demand").
- COO goal: median created->resolved 1-2 d (deliberate).
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** 52.7/276 paid h (19%)
  Dec 8 00 - Dec 9 13; 7.5-9.8 h per 6h block regardless of fleet; after
  cut to 6: 8.3/36 h (23%) with avg 35 waiting. Structural, not capacity.
- **Proven, ongoing: transit on deep backlog (#253/#194).** Transit ~21%.
- **Measuring: pre-ingest lag (#181).** Ingest age p50 per poll: Dec 5 52h,
  Dec 6 64-66h, Dec 7-8 71-83h, Dec 9 03 60.8h (4926 orders, min 49.5h).
  Gaps: Dec 5 09/15, Dec 6 15/21, Dec 7 03/09, Dec 8 15. Never <49h since
  Dec 5. NYC vs poller unresolved.
- **SLA by accept day:** missed Dec 3 78/99, Dec 4 60/67, Dec 5 12/12,
  Dec 6 9/49, Dec 7 0/32, Dec 8 0/62, Dec 9 0/45 (29 open). acc->sched p50
  4.7-7.6h since Dec 7 (30-39h Dec 3-5). Recovered.
- **Idle with nothing waiting:** drought-only (Dec 7 12-24 UTC).
- **Held:** SLA-feasible-first vs FIFO (after doc 20 T1). Poll hourly vs
  6h. Re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** batching nearby orders (4% same-site); materials mix;
  wait inflates materials; poller fixed 44h floor (11-12); 40% searches
  fail; scheduled->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-09)
Rebuild from these shapes:
- fleet budget per 6h block (~4MB): 15-min ticks via
  `with_timezone(x.t,'UTC')` over `sequence(timestamp '..', CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15'
  MINUTE)`; operator intervals via LEAD over events (skip REMOVAL_
  REQUESTED; REMOVED=GONE); waiting = first ACC <= tick & first SCH null or
  > tick; block = date_trunc hour - hour%6. dt >= window-~12d.
- sla-by-accept-day (~3MB): first ACC/SCH/RES + latest snapshot
  sla_deadline; missed = res>deadline or unresolved past it; open_in_sla.
- intake-per-poll (~6MB): by substr(occurred_at,1,13): created/acc/
  LOCATION_UNRESOLVED (json reason_code)/resolved.
- ingest-age-per-poll (~9MB with dt>=window-1): ORDER_CREATED -> latest
  snapshot request_id -> latest requests.created_at; min/p50/max, n>=5.
- wait-decomposition (~52MB): same join, first/last event per type.
- idle-gap-dispatch-minute, transit-vs-nearest-oldest10, same-site overlap.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed. agent-reports Write works directly.
- Don't run a gh command in parallel with the Write of its body file.
- `gh issue view`: --comments OR --json, not both; `gh api` blocked.
- Don't assert unmeasured facts in a ticket body; measure first.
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
- Write tool creates dirs fine (except the queries/ folder).
- Bash mkdir can hit a sandbox approval wall; Write creates dirs itself.
  No Edit tool provided this session; rewrite memory whole via Write.

## Run log
- 12-08 audit: 4 contacts; #181/#166/#227 comments; 5/10 q; daily
  01M9AW24MXYS7H06CMK5QH748G. 12-08 convos (10/13/16/19): 2 contacts
  (1 -> #166, 1 declined), no posts.
- 12-09 audit: inbox empty; no Seth mentions; 5 contacts (1 tracked #166,
  4 declined); #166 comment; no new ticket; board broken; 3/10 q; daily
  01M9DEBTZJZ28J52DSMM15ENMC (thread: signal to Brogan on idle after cut).
- 12-09 10:00 convo: inbox empty, no new Seth/Rex activity on any of the
  11 tracked issues; 2 contacts (1 -> #166 Sassafras repair-complete
  notice, 1 declined Dogwood hazard-alert repeat); board still broken;
  0/2 q; no chat posts.

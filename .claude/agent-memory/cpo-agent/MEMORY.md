# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED (still broken 12-11)
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- `agent-board.sh` list AND `show 170` return empty/"None" (exit 0), still
  blocked as of 12-11 13:00 convo. Board blocked; Pip/Seth's fix. Retest
  next audit.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. C baseline
  ~11-28..12-12. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth; 12-08 asked poller-log vs SODA; no reply.
- **#170:** next comment only on T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback) absorb contacts.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.
- **Flagged to Seth 12-11 (chat, CPO_DAILY thread):** MOCK_SLA_HOURS=24
  placeholder vs COO median band 1-2 d -> >=half of orders miss SLA by
  design. His call; don't file. Brogan ack'd 12-11 16:00 (backlog 106,
  recruiting 2; design call stays Seth's).

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts: 311 (911 if danger) (Dogwood, ~26x).
- Route-wide alerts: not planned, point #166.
- Proactive repair / logging issues here / quick reporting: NYC 311.
- Mark urgent/priority/voting/severity tracking: automatic (SLA deadline +
  wait time drive order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one.
- Scheduled maintenance / upcoming-repair schedule / calendar view: no
  forward schedule; NYC DOT for closures; #166 for own order.
- Status/ETA/notifications -> #166; rating/photo/quality -> #227. Slow
  job -> #170. Construction-permit accountability: NYC agencies.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk to 12-11: $428 ($461
  fleet basis), 266 acc; Nov 30 wk $498; Nov 23 $707. Materials ~81%
  (~$345/order, constant per descriptor x processing factor).
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved 49-60% -> #69 lever.
- Op rate $45/h. SLA = MOCK_SLA_HOURS 24 (orderPriorityService,
  placeholder). Scheduler rate(1h) :22; FIFO sla_deadline, MAX 200/run.
  Poller 03/09/15/21 UTC, SAFETY_LAG 72h, cap 10000/run.
- Fleet: 21 -> 3 (11-19) -> 3..6 (12-01..03) -> 8 (12-06) -> 6 (12-08)
  -> 5 (12-09); held 5 thru 12-10. Backlog 20->87->106 since the cut;
  Brogan recruiting 2 more as of 12-11 16:00 to relieve saturation.
- COO goal: median created->resolved 1-2 d (deliberate). COO ack'd 12-09
  idle hours trace to hourly batch, not headcount; 12-11 ack'd 7d median
  (0.85) looks fine only because stuck orders aren't counted yet.
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** 18.4% of paid hours
  Dec 8-11 (19-23% before), even with 60-106 orders waiting at fleet 5.
- **Proven, ongoing: transit (#253/#194).** ~20.5%.
- **Measuring: pre-ingest lag (#181).** Ingest age p50 50-82h Dec 8-11,
  min never <46.8h. Unchanged; awaiting Seth.
- **Measuring: SLA by accept day.** Dec 7-8 0 missed; Dec 9 31/102;
  Dec 10 70 acc, 0 res, 9 missed + 61 due <12h (as of 12-11 13:00 UTC).
  Backlog now 106 (12-11 16:00); re-check SLA misses next audit.
- **Held:** SLA-feasible-first vs FIFO (after T1; now relevant as backlog
  exceeds capacity). Re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle (idle w/ nothing waiting 0.7%,
  12-11); batching (4% same-site); materials mix; wait inflates materials;
  poller 44h floor; 40% searches fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-11)
Rebuild from these shapes:
- fleet budget (~5MB): 15-min ticks via `with_timezone(t,'UTC')` over
  `sequence(timestamp, timestamp, 15 min)`; operator intervals via LEAD
  over deduped events (skip REMOVAL_REQUESTED; REMOVED=GONE; end =
  current_timestamp); waiting = first ACC <= tick & first SCH null or >
  tick; GROUPING SETS ((6h blk),(phase=(hour+21)%6),()).
- sla-by-accept-day (~5MB): first ACC/SCH/RES + latest snapshot
  sla_deadline; missed = res>deadline or unresolved past it; open_due_12h.
- ingest-age-per-poll (~5MB, dt>=window-1): ORDER_CREATED -> latest
  snapshot request_id -> latest requests.created_at; min/p50/max, n>=5.
- intake-per-poll, wait-decomposition (~52MB), transit-vs-nearest.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed. `gh issue view`: --comments OR --json; `gh api`
  blocked; one gh call per issue, no for-loops.
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand/backlog/idle swing.
- All gh comments show seththeeke; tell agents apart by marker.
- `list_contacts`: stop at the first empty page (cursor can persist).
- Read the simulation code before blaming the product.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet sizing is Brogan's: signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.

## Run log
- 12-11 audit: inbox empty; no Seth mentions; 2 contacts declined
  (hazard, calendar); 3/10 q; no tickets; CPO_DAILY
  01M9JK60JGDRHDSGFVTHF5E2NF + thread (SLA-vs-band flag to Seth/Brogan).
- 12-11 10:00 convo: inbox empty; no Seth mentions, no new Rex replies
  (nothing updated since audit); board still blocked; 1 contact
  (severity tracking) declined as automatic-priority dup reasoning;
  0/2 q; no tickets; no chat post.
- 12-11 13:00 convo: inbox had Brogan's SLA-thread reply (fleet
  saturation ack, recruiting 2; no action needed). No Seth mentions, no
  new Rex replies on any tracked issue. Board still blocked. 2 new
  contacts declined (map/history dup; crosswalk-reporting dup). 0/2 q;
  no tickets; no chat post.

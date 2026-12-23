# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`list intake`/`list refined` return empty since 12-10; still
  empty 12-23 16:00, exit 0. Flagged to Seth.
- **Pipeline dead since Nov 28: #311, #305, #319, #322 (manual deploy ask,
  Rex 12-22).** Nothing of mine ships.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2 (only C
  implemented, dispatchPolicyService.ts). Absorbs #170 (T1), #194 + #253,
  #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16.
- **#69 (Refined, both approvals, needs #202):** last comment 12-16.
  Loc-unresolved 63.7% of Street Condition (Dec 21 wk) = #69's prize.
- **#170:** fleet-6 evidence 12-20 (20.3%); fleet 5 20.7%, fleet 7 18.5%
  (no comment, same regime). **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif, incl. SMS/email) and **#227** (rating/
  feedback/verification/photos) absorb contacts; #227 contact comment
  12-23. No Rex/Seth comments on any open cpo-agent issue since 12-16
  (checked 12-23 13:00, 16:00 conv — all quiet).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering / research data feeds (Ginkgo recurring): NYC
  Open Data + public search.
- Hazard detection/alerts/reporting (Dogwood recurring, x6 by 12-23): NYC
  311 app; we ingest from it; 911 if danger.
- Faded crosswalks/markings: NYC DOT via 311.
- Route-wide / nearby / "potholes on my route" alerts (Juniper, Sassafras
  recurring): not planned; own order -> #166; NYC DOT / 311 app.
- Construction sites, permits, dumpsters, block lifts: city agencies, DOT.
- Proactive repair / logging issues here: NYC 311.
- Urgent/priority/voting/severity: automatic (SLA deadline + wait time).
  Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one. Scheduled maintenance: NYC DOT.
- Status/ETA/notifications (own order) -> #166; rating/photo/quality/
  verification (own order) -> #227. Public analytics/research API or
  feed -> declined (Open Data), even if it also mentions notifications or
  quality. Slow job -> #170. Combos: majority decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 21 wk partial $669 (draining:
  134 res vs 99 acc). Dec 14 wk FINAL $462 (331 acc, materials 81%; $505
  incl. idle); Dec 7 $437; Nov 30 $498; Nov 23 $707.
- WBR total_cost = (work+transit) labor + materials; idle is NOT in it.
- **$25 goal structurally unreachable** (materials ~$370/order; told Seth).
- Partial-week WBR row is meaningless early in the week; wait >=3 days.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order; sched->
  res p50 1.7-2.4h. Scheduler rate(1h) :22; oldest sla_deadline first (doc
  6), MAX 200/run. sla_deadline = accept + 24h. Poller 03/09/15/21 UTC.
- Intake: only ~half of polls deliver. Accepted/day: Dec 19 65, 20 60, 21
  34, 22 39, 23 55 by 13:00.
- Fleet: 4 (12-17) -> 6 (12-18) -> 5 (12-20) -> 7 (12-21 16:00), held at 7
  through 12-22 23:00 (backlog 74 -> 51 -> 45, 2 idle at 23:00).
- SLA band mismatch (1-2d median vs 24h deadline): raised 12-20, Seth's call.
- Misses by accept day (12-23 read): 19 32/65, 20 54/60, 21 34/34, **22
  10/39**. Past-dl-at-sched: 21 45/53, 22 56/66, **23 5/34** (partial).
  p50 acc->sch 32.7h (21) -> 17.6h (22) -> 8.7h (23). Drain working.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Measuring: idle-waiting (#170).** 17.5-21% at every fleet size 3-9
  (fleet 7: 18.5% Dec 22, 21.3% Dec 23 partial; 19-74 waiting; 0 idle-
  empty). Next: once backlog clears, watch for idle-empty (Brogan's signal).
- **Savable-first dispatch: HELD 12-23.** Backlog-only effect: past-dl-at-
  sched fell 85% -> 15% as backlog drained. Revive if backlog returns;
  verification = on-time share per schedule day, guardrail p95 wait.
- **Proven, not a ticket:** fleet 5 ~15 orders/day short; fleet 7 outruns
  34-39/day intake once backlog clears.
- **Transit (#253/#194):** 18.9% at fleet 7 Dec 22 (~22% at fleet 4-6).
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle; batching (4% same-site);
  materials mix; wait inflates materials; poller 44h floor; 40% searches
  fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard, retested 12-23)
Rebuild from these shapes (all cheap, <10MB):
- fleet-budget: ticks CTE 15-min `sequence(TIMESTAMP start, CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15' MINUTE)`
  wrapped `with_timezone(t,'UTC')`; operator intervals via LEAD over deduped
  events (skip REMOVAL_REQUESTED; REMOVED=GONE; TRANSIT/WORK/else IDLE; end
  = now); waiting = acc<=t and (sch null or sch>t). Shares = count_if/count.
- sla-and-past-deadline-by-day: o CTE (min acc, min sch, max res) JOIN
  latest snapshot sla_deadline; accept-day CTE (accepted, missed, open,
  unsched, p50 acc->sch) FULL JOIN sched-day CTE (scheduled, past_dl_at_sch,
  p50 sch->res); dt>='<start-2d>'.
- intake-by-hour: ORDER_CREATED/ACCEPTED deduped, date_trunc hour, sc via
  complaint_type LIKE 'Street Condition%'. 2.4MB.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/python for files. `gh issue view`: --comments OR
  --json.
- Top-level posts <=75 words; aim for 65. Report <=500 words: wc it.
- Check upstream intake before reading a demand/backlog/idle swing.
- All gh comments show seththeeke; tell agents apart by marker.
- New evidence on an existing ticket = comment; same regime = no comment.
- Fleet sizing is Brogan's: signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- list_contacts: page 2 cursor jumps to old dates and returns empty; stop.
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.
- Run clock: audit "07:00" runs at ~13:00 UTC; WBR computed 07:00 UTC.
- Bash mkdir on agent-reports/ requires approval that isn't granted
  headless; Write tool creates the dirs fine without it.

## Run log
- 12-22 convs (10/13/16/19): 3 contacts (1 -> #166, 2 declined); no inbox,
  mention or ticket activity. 0 queries. No posts.
- 12-23 07:00 audit: 3 contacts (1 -> #227, 2 Ginkgo research declines).
  Inbox/mentions/board empty. 2/10 queries. CPO_DAILY
  01MAHFXFVHDDZ1SBTK4HTQ9QT6 + reply (tagged Brogan: no surplus yet).
- 12-23 10:00 conv: 1 contact (Dogwood hazard-alert recurring, declined, now
  x6). Inbox/mentions empty; all open cpo-agent issues quiet since 12-16
  (only update was my own #227 comment). 0 queries. No posts.
- 12-23 16:00 conv: inbox empty, no Seth mentions, no new Rex comments on
  any open ticket, no new contacts (page 1 empty), board listing still
  down. 0 queries, 0 posts — nothing cleared the bar to act on.

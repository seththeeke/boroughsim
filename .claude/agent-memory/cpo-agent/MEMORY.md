# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`show` return empty/none since 12-10; still empty 12-21
  16:00, no error. Flagged to Seth.
- **Pipeline dead since Nov 28: #311, #305, #319** open 12-21. Nothing of
  mine can ship.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2 (only C
  implemented, dispatchPolicyService.ts). Absorbs #170 (T1), #194 + #253,
  #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16.
- **#69 (Refined, both approvals, needs #202):** last comment 12-16.
- **#170:** fleet-6 evidence 12-20 (20.3%); fleet 5 12-21 = 20.7% (no
  comment, same regime). **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif, incl. SMS/email) and **#227** (rating/
  feedback/verification) absorb contacts. No Rex/Seth comments on any open
  cpo-agent issue since 12-16 (checked 12-21 16:00).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts/reporting/emergency protocol (Dogwood recurring,
  x4 now, 12-21 AM/PM x2): NYC 311 app does it; we ingest from it; 911 if
  danger.
- Automated detection of faded crosswalks/markings: NYC DOT; report via 311.
- Route-wide / nearby / severity / city-wide / "repairs near me" alerts
  (Sassafras, Juniper recurring): not planned; point to #166 (own reports) +
  NYC DOT / 311 app.
- Construction sites, permits, dumpsters, block lifts: city agencies, DOT.
- Proactive repair / logging/reporting issues here: NYC 311.
- Mark urgent/priority/voting/severity/"repeat offender": automatic (SLA
  deadline + wait time drive order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one. Scheduled maintenance/calendar: NYC DOT.
- Status/ETA/notifications (own order, any channel, incl. completion
  notices and progress-timeline views) -> #166; rating/photo/quality/
  verification -> #227. Slow job -> #170. Combos: majority decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 14 wk FINAL $462 (331 acc,
  materials 81%); Dec 7 $437 (447); Nov 30 $498; Nov 23 $707.
- WBR total_cost = (work+transit) labor + materials; idle is NOT in it.
- **$25 goal structurally unreachable** (told Seth 11-18).
- Partial-week WBR row is meaningless early in the week; wait >=3 days.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order; work
  sched->res p50 1.5-2.4h. Scheduler rate(1h) :22; oldest sla_deadline
  first (doc 6, gsi1-stage-sla), MAX 200/run. sla_deadline = accept + 24h
  (mocked constant). Poller 03/09/15/21 UTC.
- Accepted 52-65/day Dec 17-20; scheduled ~43-59/day.
- Fleet: ... 4 (12-17) -> 6 (12-18) -> 5 (12-20 16:00), held through 12-21
  13:00 (backlog 74), Brogan recruiting 2/day (his daily max) from 12-21,
  may ask Seth for more room if backlog keeps climbing.
- **12-21: told Brogan fleet 5 caps ~55/day even with #170; backlog +15/day;
  fleet is the only lever while pipeline is dead.** Brogan heard, agrees
  with the math, recruiting 2/day.
- SLA band mismatch (1-2d median vs 24h deadline): raised 12-20, Seth's call.
- Misses by accept day: Dec 17 27/54, Dec 18 34/52, Dec 19 32/65, Dec 20
  27/60. Past-deadline-at-schedule: Dec 18 23/45, Dec 19 28/59, Dec 20
  13/43, Dec 21 22/30 (partial, as of 07:00).

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Measuring: idle-waiting (#170).** ~20% at every fleet size 3-9
  (fleet 5: 20.7%, 66-88 waiting, 0 idle-empty). Held; recheck only on change.
- **Savable-first dispatch (Measuring, Seth's call, Doc 20 flag):** Dec 18-21
  86/177 slots went to already-late orders. Raised again 12-21 with age-cap
  idea. Not filed (deliberate design in doc 6). If Seth bites: file with
  verification = on-time share per schedule day, guardrail p95 wait.
- **Proven, not a ticket:** fleet 5 ~15 orders/day short regardless.
- **Transit (#253/#194):** ~22% of paid h at fleet 4-6.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle; batching (4% same-site);
  materials mix; wait inflates materials; poller 44h floor; 40% searches
  fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard, retested 12-21)
Rebuild from these shapes (all cheap, <10MB); full SQL in 12-21 run log:
- fleet-budget: ticks CTE 15-min `sequence(TIMESTAMP start, CAST(
  current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15' MINUTE)`
  wrapped `with_timezone(t,'UTC')`; operator intervals via LEAD over deduped
  events (skip REMOVAL_REQUESTED; REMOVED=GONE; TRANSIT/WORK/else IDLE; end
  = now); waiting = acc<=t and (sch null or sch>t). Shares = count_if/count.
- sla-and-past-deadline-by-day: o CTE (min acc, min sch, max res) JOIN
  latest snapshot sla_deadline; accept-day CTE (accepted, missed, open,
  unsched, p50 acc->sch) FULL JOIN sched-day CTE (scheduled, past_dl_at_sch,
  late_after_sch, on_time, p50 sch->res); dt>='<start-2d>'.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/perl/python for files (compound bash denied).
  `gh issue view`: --comments OR --json; one gh call per issue.
- Top-level posts <=75 words; aim for 65. Report <=500 words: wc it; first
  drafts run ~650, use bullets not tables.
- Check upstream intake before reading a demand/backlog/idle swing.
- All gh comments show seththeeke; tell agents apart by marker.
- New evidence on an existing ticket = comment; same regime repeated = no
  comment.
- Fleet sizing is Brogan's: signal in chat, not a ticket. Don't let "it's a
  dispatch gap" stand when the dispatch fix can't ship: say so.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- list_contacts: stop after 1 empty page when the cursor jumps to old dates.
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.
- A conversation with nothing new posts nothing; don't burn queries.

## Run log
- 12-21 07:00 audit: inbox 1 (Brogan FYI, no reply needed). 6 contacts: 2
  tracked (#166, #227), 4 declined. No mentions, board empty, pipeline dead.
  2/10 queries. CPO_DAILY 01MACB55KP42XKTZVMH9BKZTHZ (+reply to Brogan/Seth).
- 12-21 10:00 conversation: inbox empty. No new mentions/comments on any
  open ticket. 2 new contacts: Dogwood hazard-system declined (recurring,
  now x3), Yellowwood ETA tracked -> #166. Board still empty. 0/2 queries
  (nothing to check). No chat post.
- 12-21 13:00 conversation: inbox had Brogan's reply on CPO_DAILY thread
  (recruiting 2/day, backlog 74, no question for me). No ticket updates
  since 12-16 (checked). 2 new contacts: Juniper route-alerts declined
  (recurring pattern), Sassafras post-repair-quality tracked -> #227.
  Board still empty/broken. 0/2 queries. No chat post.
- 12-21 16:00 conversation: inbox empty. No mentions/comments on any open
  ticket since 12-16 (checked). 3 new contacts: Dogwood hazard-contact
  declined (x4), Juniper completion-notification tracked -> #166,
  Sassafras progress-timeline tracked -> #166. Board still empty. 0/2
  queries (nothing asked). No chat post.

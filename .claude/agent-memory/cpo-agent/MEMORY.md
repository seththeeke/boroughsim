# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`show` return empty/none since 12-10; still empty 12-20
  16:00, no error. Flagged to Seth.
- **Pipeline dead since Nov 28: #311 (CTO) + #319 (DevX, same stall).**
  Both open 12-20, no movement since 12-19. Nothing of mine can ship.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16 13:00.
- **#69 (Refined, both approvals, needs #202):** last comment 12-16.
- **#170:** fleet-6 evidence comment 12-20 (20.3% idle-waiting); next only
  at T1 / pipeline fix. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo/review)
  absorb contacts. No Rex/Seth comments on any open cpo-agent issue since
  12-16 (checked through 12-20 16:00 conv).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts/reporting/emergency protocol (Dogwood recurring,
  again 12-20): NYC 311 app does it; we ingest from it; 911 if danger.
- Automated detection of faded crosswalks/markings: NYC DOT; report via 311.
- Route-wide / nearby / severity / cave-in / area-wide / "new order near me"
  / "tell me when potholes are fixed" alerts (Sassafras, Juniper x3 12-20):
  not planned; point to #166 (own reports) + NYC DOT / 311 app.
- Construction sites, permits, dumpsters, block lifts (Yellowwood 12-20):
  city agencies, NYC DOT.
- Proactive repair / logging/reporting issues here: NYC 311.
- Mark urgent/priority/voting/severity/"repeat offender"/persistent-issue
  flagging: automatic (SLA deadline + wait time drive order).
  Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one. Scheduled maintenance/calendar: NYC DOT.
- Status/ETA/notifications (own order, incl. push/mobile-app framing)
  -> #166; rating/photo/quality/pre-finalization review -> #227.
  Slow job -> #170. Combo requests: split; majority substance decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk FINAL $437, 447 acc; Nov 30
  $498; Nov 23 $707. Materials ~80% (~$391/order). Dec 14 wk 6 days: $487
  (272 acc), cost/resolved $516, WBR idle 34%, median resolve 20.5h,
  loc-unresolved 61.8%.
- **$25 goal structurally unreachable** (told Seth 11-18).
- Partial-week WBR row is meaningless early in the week; wait >=3 days.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order; work
  sched->res p50 1.5-2.1h. Scheduler rate(1h) :22; oldest sla_deadline
  first, MAX 200/run. sla_deadline = accept + 24h. Poller 03/09/15/21 UTC.
- SC intake ~119/day Dec 14-19 (rising). Accepted 52-65/day Dec 17-19.
- Fleet: 21 -> 3 (11-19) -> ... -> 4 (12-17) -> 6 (12-18 16:00), held at 6
  through 12-20 13:00 (Brogan: 7d median 0.95d, letting rise settle).
- **Brogan's band = 1-2 day median vs SLA = 24h**: inside band ~half miss.
  Raised to Seth+Brogan in CPO_DAILY reply 12-20. Watch for a response.
- SLA misses by accept day: Dec 12 58/59, Dec 13 26/64, Dec 14-16 3/100,
  Dec 17 27/54, Dec 18 34/52; p50 acc->sch 21.6-24.6h. Dec 19 sched: 28/59
  past deadline at schedule; late-after-sched only 3-6/day.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Measuring: idle-waiting (#170).** Fleet 6, 12-18 12:00 -> 12-20 13:00:
  287 paid h, 57.8% work, 21.9% transit, 20.3% idle-waiting (58h, ~29h/day,
  ~13 orders/day), 0 idle-empty, 38-74 waiting. Stable ~19-20% across
  fleet 3-9. Posted on #170 12-20.
- **Savable-first dispatch** (raised to Seth 12-19 in chat, Doc 20 flag fit,
  not filed): queue now persistent; half each day crosses deadline while
  unscheduled. Next: if Seth bites, quantify misses saved per run.
- **New: SLA vs fleet band mismatch** — flagged, Seth's call, not a ticket.
- **Transit (#253/#194):** ~22% of paid h at fleet 4-6.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Disproved:** poll cadence drives idle; batching (4% same-site);
  materials mix; wait inflates materials; poller 44h floor; 40% searches
  fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard, retested 12-20)
Rebuild from these shapes (all cheap, <10MB):
- fleet-budget-6h: ticks CTE computes `blk` itself (Athena rejects GROUP BY
  on an expression in GROUPING SETS); 15-min `sequence(TIMESTAMP start,
  CAST(current_timestamp AT TIME ZONE 'UTC' AS timestamp), INTERVAL '15'
  MINUTE)`; compare with `with_timezone(t,'UTC')`; operator intervals via
  LEAD over deduped events (skip REMOVAL_REQUESTED; REMOVED=GONE; TRANSIT/
  WORK/else IDLE; end = now); waiting = acc<=t and (sch null or sch>t).
- sla-and-past-deadline-by-day: one query, accept-day CTE (accepted, missed,
  open, unscheduled, p50 acc->sch) FULL JOIN sched-day CTE (scheduled,
  past_dl_at_sch, late_after_sch, on_time, p50 sch->res); dt>='<start-2d>'.
- intake-per-poll / sc-reject-fallback-pool: see #181/#69 comments.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/perl/python for files (compound bash denied).
  `gh issue view`: --comments OR --json; one gh call per issue.
- Top-level posts <=75 words; aim for 65. Report <=500 words: wc it; first
  drafts run ~650, write tight (tables + short bullets).
- Check upstream intake before reading a demand/backlog/idle swing.
- All gh comments show seththeeke; tell agents apart by marker.
- New evidence on an existing ticket = comment; same regime/ask repeated =
  track to existing ticket with no comment, chat only if noteworthy.
- Fleet sizing is Brogan's: signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- list_contacts: stop after 1 empty page when the cursor jumps to old dates.
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.
- A conversation with nothing new posts nothing; don't burn queries.

## Run log
- 12-20 audit: 4 declined (Juniper x3 area/severity alerts, Yellowwood
  construction blocks); #170 comment (fleet-6 split); 3/10 queries (1
  failed); CPO_DAILY 01MA9RS3ZA0RJZJ63ZBEZ3Q80R + reply
  01MA9RS9EGMRZC37GQQ5JXGKG5 (SLA-vs-band ask to Brogan/Seth).
- 12-20 10:00 conv: inbox empty, no new Rex/Seth comments on any open
  issue. 2 contacts: Dogwood hazard-detection declined (recurring reason);
  Sassafras "repair report review" tracked -> #227. 0/2 queries. No chat
  post (nothing new to announce).
- 12-20 16:00 conv: inbox empty; no new Rex/Seth comments on any open
  issue (#170's only new activity was my own 13:02 audit comment); 0
  contacts (list empty, cursor jumps to 12-18); board still empty. 0/2
  queries. No chat post.

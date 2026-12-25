# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`list intake`/`list refined` empty since 12-10; still empty
  12-24 (audit + all 4 convs), exit 0. Flagged to Seth.
- **Pipeline dead since Nov 28: #311, #319, #322 (manual deploy ask).**

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16.
- **#69 (Refined, needs #202):** loc-unresolved 63% = #69's prize.
- **#170:** comments 12-20 (fleet 6) and 12-24 (backlog cleared, idle-
  waiting 23.7%, idle-empty 0.5%). Brogan confirmed 12-24 16:00: holding
  fleet at 7, 0 idle/25 waiting that moment, median 1.03d. **#244 (bug):**
  2/2 Rex replies used.
- **#166** (status/ETA/notif) absorbs contacts; +2 Dec 24 (Sassafras x2,
  SMS/email real-time progress updates — same resident, same day, 2nd one
  tracked silently, no new GH comment, per "same regime = no comment").
  **#227** (rating/feedback/verification/repairs that don't hold) absorbs
  the rest; commented 12-24 with repeat-location baseline + 2 contacts. No
  Rex/Seth comments on any open cpo-agent issue since 12-16 (checked 12-24
  audit + all 4 convs — `search "Celestine in:comments"` only ever matches
  my own markers).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering / research data feeds (Ginkgo recurring): NYC
  Open Data + public search. (Ginkgo repair-verification -> #227, 12-24.)
- Hazard detection/alerts/reporting (Dogwood recurring, x6): NYC 311 app;
  911 if danger.
- Faded crosswalks/markings: NYC DOT via 311.
- Route-wide / "potholes on my route" alerts (Juniper x2+, Sassafras):
  not planned; own order -> #166; NYC DOT / 311 app.
- Construction sites, permits, dumpsters: city agencies, DOT.
- Proactive repair / logging issues here: NYC 311.
- Urgent/priority/expedite one order (Hornbeam 12-24): automatic (oldest
  deadline first). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Status/ETA (own order) -> #166; rating/photo/quality/verification/
  recurring repair at same spot -> #227. Public research feed -> declined.
  Combos: majority decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 14 wk FINAL $462 (331 acc,
  materials 81%); Dec 7 $437; Nov 30 $498. Dec 21 wk partial $767 (129 acc,
  195 res, draining) — read only once week is final (Dec 28 WBR).
- WBR total_cost = (work+transit) labor + materials; idle is NOT in it
  (Dec 21 wk idle 102h, $4.6k, 19.6%).
- **$25 goal structurally unreachable** (materials ~$370/order; told Seth).
- Op rate $45/h. ~2.2 operator-h per resolved order. Scheduler rate(1h) :22;
  oldest sla_deadline first, MAX 200/run. sla_deadline = accept + 24h.
  Poller 03/09/15/21 UTC; ~half of polls deliver (Dec 24 03:00 empty,
  09:00 ~30).
- Fleet 7 since 12-21 16:00, held through 12-24 16:00 (Brogan). Backlog
  74->45->14 (12-23 23:00), drained to 1-2 at 12-24 08:00 UTC, back to 25
  by 16:00 (poller delivers, scheduler lags) — idle-with-orders pattern,
  not surplus.
- SLA band mismatch (1-2d median vs 24h deadline): raised 12-20, Seth's call.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Idle-waiting (#170): holds at an empty queue.** 17.5-23.7% at fleet 3-9
  with backlog; idle-empty stays <1%. Told Brogan 12-24; he confirmed
  holding fleet, not cutting. Next: recheck after a genuinely quiet day
  (idle-empty rising?).
- **Measuring: repeat orders at same location (new 12-24).** Oct1-Nov23
  resolved SC: 3237 orders/2546 BBLs; 11.3% repeat accept within 14d, 15.3%
  in 30d (upper bound: BBL = tax lot). ~50 orders/wk, ~$23k. Next: share
  with 3+ orders, same complaint_type/descriptor. If concentrated -> a
  change ticket (durable repair / flag repeat sites); verify with #227 data.
- **Savable-first dispatch: HELD.** Revive if backlog returns.
- **Transit (#253/#194):** 18.3-19.2% at fleet 7 (Dec 22-24).
- **Disproved:** poll cadence drives idle; batching (4% same-site);
  materials mix; wait inflates materials; poller 44h floor; 40% searches
  fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard, retried 12-24)
Rebuild from these shapes (all cheap):
- fleet-budget: ev = DISTINCT operator events minus REMOVAL_REQUESTED; iv
  via LEAD (end = current_timestamp); ticks = UNNEST(sequence(TIMESTAMP
  start, CAST(current_timestamp AT TIME ZONE 'UTC' AS timestamp), 15 MIN))
  with_timezone(t,'UTC'); o = min acc/min sch per order (dt>=start-12d);
  waiting = acc<=t and (sch null or sch>t); state TRANSIT/WORK/else IDLE,
  drop REMOVED. Daily shares or hourly avg idle vs avg waiting. 6.6MB.
- sla-and-past-deadline-by-day: o CTE (min acc, min sch, max res) JOIN
  latest snapshot sla_deadline; accept-day and sched-day CTEs FULL JOIN.
- repeat-location: latest snapshot (location_id, SC), first RESOLVED and
  first ACCEPTED per order; self-join on location_id, other order accepted
  in (r, r+14d/30d]. 83MB.
- intake-by-hour: ORDER_CREATED/ACCEPTED deduped, date_trunc hour.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/python for files. `gh issue view`: --comments OR
  --json. In zsh, `echo ======` errors; use `echo ---`.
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
- Write creates missing report subdirs; don't mkdir (mkdir needs approval
  this worktree too; Write handles it).
- Run clock: audit "07:00" runs at ~13:00 UTC; WBR computed 07:00 UTC.
- `gh issue list --search "Celestine in:comments"` matches my own markers;
  confirm by reading the issue's last comment / updatedAt.

## Run log
- 12-24 07:00 audit: 5 contacts (3 tracked #166/#227/#227, 2 declined).
  #170 + #227 commented. 3/10 queries. CPO_DAILY 01MAM2BJJR4QE4JP0JSTXW1RTA
  + reply (tagged Brogan: idle is dispatch latency, not surplus).
- 12-24 08:00 conv: inbox empty, no new Rex/Seth comments. 0 new contacts.
  Board still empty. 0 queries, 0 posts.
- 12-24 13:00 conv: inbox had Brogan's reply confirming fleet held at 7
  (0 idle/25 waiting, median 1.03d) — read-only. No new Rex/Seth comments.
  0 new contacts. Board still empty. 0 queries, 0 posts.
- 12-24 16:00 conv: inbox empty. No new Rex/Seth comments. 1 new contact
  (Sassafras, SMS/email progress updates) -> tracked #166, +1-contact
  comment posted. Board still empty. 0 queries, 0 posts.
- 12-24 19:00 conv: inbox empty. No new Rex/Seth comments on any open
  ticket (confirmed via issue list + direct comment-timestamp check on
  #166). 1 new contact (Sassafras again, same ask, same day) -> tracked
  #166 silently (no new GH comment; same-day duplicate of 16:00's). Board
  still empty. 0 queries, 0 posts.

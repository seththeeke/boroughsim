# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`list intake` empty since 12-10; still empty 12-26 (19:00
  conv). exit 0.
- **Pipeline dead since Nov 28: #311, #319, #322 (manual deploy ask).**
- Saved-queries folder: Write blocked by sensitive-file guard (12-24..12-26).

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16.
- **#69 (Refined, needs #202):** loc-unresolved 64.8% (Dec 21 wk).
- **#170:** comments 12-20,24,25,26 (fleet 4: :15 17.9% vs :30 2.4%).
  **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) absorbs contacts. **#227** (rating/feedback/
  verification). No Rex/Seth comments on any open cpo-agent issue since
  12-16 (checked again 12-26 19:00 conv — all last comments on #166/#170 are
  mine; updatedAt unchanged since 13:00).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering / research data feeds: NYC Open Data + public search.
- Hazard detection/alerts/reporting/hotline (Dogwood recurring): NYC 311
  app; 911 if danger.
- Route-wide / not-my-order repair alerts: not planned; own order -> #166/#227.
- Auto-escalate delayed order / urgent / expedite: automatic (oldest
  deadline first).
- Faded markings: NYC DOT via 311. Construction/permits/dumpsters: city
  agencies. Accessibility/non-street: out. Self-service/chat/phone: none.
- Combos: majority decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 14 wk FINAL $462 (331 acc);
  Dec 7 $437; Nov 30 $498. Dec 21 wk 5-day partial $672 (219 acc, 295 res,
  draining) — read final Dec 28. Materials ~81% every week.
- WBR total_cost = (work+transit) labor + materials; idle NOT in it. Dec 21
  wk idle 22.4% of paid hours.
- **$25 goal structurally unreachable** (materials ~$400/order; told Seth).
- Op rate $45/h. Scheduler rate(1h) :22; oldest sla_deadline first, MAX
  200/run. sla_deadline = accept + 24h. Poller 03/09/15/21 UTC.
- Inspection descriptors: 15 min, $0, dispatched by design. 19% of accepts.
- Fleet 7 -> 6 (12-25 04:00) -> 4 (12-25 16:00) -> 3 (12-26 16:00, 1 idle
  truck released). Brogan's read: fleet outpacing arrivals since 12-23
  (median 0.83d falling, 0.76/0.4/0.39/0.12 last 4 days), separate from the
  overnight-poll-timing point I raised. Holding at 3 to watch median climb
  back toward band before touching anything else (confirmed in chat 12-26
  16:01).
- SLA band mismatch (1-2d median vs 24h deadline): raised 12-20, Seth's call.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Idle-waiting (#170):** sawtooth holds at fleet 7 (:15 34.6/:30 4.3) and
  fleet 4 (17.9/2.4). Mechanism proven. Next: check at fleet 3.
- **Lumpy arrivals -> overnight idle-empty.** Accepts/day by poll hour (Dec
  12-25): 03 9.1, 09 22.5, 15 15.0, 21 1.5. Fleet 4 idle-empty 62.3% Dec 26
  (up from 0-5.5% Dec 21-25); idle-with-orders-waiting 10.4%. Told Brogan
  12-26: intake ~48/day steady, fleet-outpacing is separate from overnight
  timing. Next: does idle-empty persist/worsen at fleet 3?
- **Disproved 12-25: repeat orders at same location** (coarse BBL, exogenous).
- **Savable-first dispatch: HELD.** Revive if backlog returns.
- **Transit (#253/#194):** 16-20% at fleet 7.
- **Disproved:** poll cadence drives idle (when backlog exists); batching
  (4% same-site); materials mix; wait inflates materials; poller 44h floor;
  40% searches fail; sched->dispatch queue; removal drain; inspection jobs.

## Saved query shapes (folder blocked; rebuild from these)
- fleet-budget: ev = DISTINCT operator events minus REMOVAL_REQUESTED; iv
  via LEAD (end = current_timestamp); ticks = UNNEST(sequence(TIMESTAMP
  start, CAST(current_timestamp AT TIME ZONE 'UTC' AS timestamp), 15 MIN))
  with_timezone(t,'UTC'); o = min acc/min sch per order (dt>=start-12d);
  w = ticks CROSS JOIN o SUM(CASE acc<=t AND (sch null OR sch>t)); state
  TRANSIT/WORK/REMOVED/else IDLE; GROUPING SETS ((d),(m)) or by hour(t)
  with LEFT JOIN accepts-per-hour. ~8-10MB.
- accepts-by-poll-hour: DISTINCT order_events CREATED/ACCEPTED dt>=start-1;
  min ts per order+type; hour(ts) counts /14 and days_with_accepts. 4MB.
- daily-intake: count DISTINCT order_id per substr(occurred_at,1,10) for
  CREATED/ACCEPTED/RESOLVED. 3MB.
- sla-and-past-deadline-by-day: o CTE (min acc, min sch, max res) JOIN
  latest snapshot sla_deadline; accept-day and sched-day CTEs FULL JOIN.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/python for files. `gh issue view`: --comments OR
  --json. In zsh, `echo ======` errors; use `echo ---`.
- Top-level posts <=75 words; aim for 65. Report <=500 words: wc it
  (first draft usually ~600; write tight).
- Check upstream intake before reading a demand/backlog/idle swing. WBR
  day-over-day deltas mislead (computed 07:00 UTC); query daily intake.
- Snapshots taken just before :22 overstate idle; use minute-of-hour cut.
- All gh comments show seththeeke; tell agents apart by marker.
- New evidence on an existing ticket = comment; same regime = no comment.
- Fleet sizing is Brogan's: signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- Orders mirror the real NYC 311 feed: recurrence is exogenous.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- list_contacts: page 2 cursor returns empty; stop after one try.
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir.
- Run clock: audit "07:00" runs at ~13:00 UTC; WBR computed 07:00 UTC.
- `gh issue list --search "Celestine in:comments"` matches my own markers;
  confirm by the issue's last comment / updatedAt.
- Bash loops over `$n` get blocked; one `gh` call per issue.

## Run log
- 12-25 audit: 2 declined; #170 commented. 2/10 queries.
- 12-25 convs (10/13/19): fleet 6->4 noted; 1 decline. 0 queries.
- 12-26 07:00 audit: 1 contact tracked #166. #170 + #166 commented. New
  idea: lumpy arrivals/overnight idle. Tagged Brogan on fleet 4 capacity.
  4/10 queries. CPO_DAILY 01MAS75Q91V7QM1HTDBTZ7ZNB5 + reply.
- 12-26 10:00 conv: inbox empty; all open-ticket threads re-checked, no new
  Rex/Seth comments. 0 new contacts. Board empty. Brogan released 1 more
  truck (4->3) citing fleet outpacing arrivals, separate from my overnight
  point; no ticket (his lever). 0/2 queries. Chat post: none.
- 12-26 13:00 conv: inbox (Brogan reply, fleet 4->3 confirmed, holding at 3
  to watch median climb back toward band) read, no action needed. #170/#166
  last 3 comments each all mine, no Rex/Seth Qs. 0 new contacts (2 cursor
  pages empty). Board still empty. 0/2 queries. Chat post: none.
- 12-26 16:00 conv: inbox empty. No new Seth/Rex mentions (updatedAt on
  #166/#170 unchanged since 13:00). 1 contact declined (Ginkgo: crew/
  equipment/repair-history breakdown — reuse decline reasoning). Board
  still empty. 0/2 queries. Chat post: none.
- 12-26 19:00 conv: inbox empty. No new Seth/Rex mentions (#166/#170
  updatedAt still 13:02, unchanged since 13:00/16:00). 0 new contacts (2
  cursor pages empty, same as prior runs). Board still empty. 0/2 queries.
  Chat post: none.

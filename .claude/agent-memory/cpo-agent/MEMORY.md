# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list` empty since 12-10; still empty 01-01 13:00 conv (exit 0).
- **Pipeline dead since Nov 28: #311, #319, #322 (manual deploy ask).**
- Saved-queries folder: Write blocked ("sensitive file") 12-24..01-01.
- Guard blocks `>` redirects outside /tmp even in printf; use Write to /tmp.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16.
- **#69 (Refined, needs #202):** loc-unresolved 62.6% (Dec 28 wk).
- **#170:** comments 12-20,24,25,26,31, 01-01 x2. Brogan (01-01 16:00)
  acknowledged, will weigh before exceeding recruit cap; recruiting 2 now
  within normal limit regardless (median 2.4-2.5d, backlog stuck 135).
  **#253:** commented 12-31. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) absorbs contacts. **#227** (rating/feedback/
  verification; photos out of scope). No new Rex/Seth comments on any open
  cpo-agent issue as of 01-01 13:00 conv (search matches are my own markers;
  170/253/227/166/181/69/234/244/194/213 all last-touched by me).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering / research data feeds: NYC Open Data + public search.
- Hazard detection/alerts/reporting/hotline (Dogwood recurring): NYC 311
  app; 911 if danger.
- Route-wide / not-my-order repair alerts (Juniper recurring, incl. 01-01
  "night-time ETA for hazard fixes"): not planned; own order -> #166/#227.
- Recurring/persistent-issue-at-location alert or priority (Sycamore).
- Photo upload / geolocation pin / citizen inspections (Sassafras
  recurring): location + reports come via NYC 311; post-repair -> #227.
- Auto-escalate / urgent / expedite a specific order (Hornbeam 01-01):
  oldest deadline first; mention #170/#253 throughput work.
- Faded markings: NYC DOT via 311. Construction/permits/dumpsters: city
  agencies. Accessibility/non-street: out. Self-service/chat/phone: none.
- Combos: majority decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 21 wk FINAL $626 (269 acc);
  Dec 14 $462; Dec 7 $437. Dec 28 wk 4-day partial $269 (108 res vs 196
  acc; lagging, will climb). Materials ~80% every week.
- WBR total_cost = (work+transit) labor + materials; idle NOT in it.
- **$25 goal structurally unreachable** (materials ~$400/order; told Seth).
- Op rate $45/h. Scheduler rate(1h) :22; oldest sla_deadline first, MAX
  200/run. sla_deadline = accept + 24h. Poller 03/09/15/21 UTC.
- Inspection descriptors: 15 min, $0, dispatched by design. 19% of accepts.
- Fleet 7 -> 4 (12-25) -> 3 -> 2 (12-27) -> 4 (12-30 23:00) -> 6 (12-31
  16:00). Backlog 106+ at 01-01, still rising; accepts 56-68/day vs
  43 jobs started 12-31. Brogan recruiting 2 more (01-01 16:00), staying
  within normal cap for now; will revisit sizing once #170 ships.
- Job cycle ~113 min (transit ~31 + work ~82) at fleet 6.
- SLA band mismatch (1-2d median vs 24h deadline): raised 12-20, Seth's call.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Idle-waiting (#170):** proven at fleet 7/4/2/6: :15 34.6/17.9/31.7/
  35.3% vs :30 4.3/2.4/5.0/3.3%. Fleet 6 total 19.1% (~23 op-h/day above
  floor, ~12 jobs/day, ~$1k/day). Only comment on a new regime.
- **Transit (#253):** 27-31 min fleet 7, 37-39 fleet 2, 30-32 fleet 6
  (21.8% of paid time). Next: nearest-of-10-oldest savings vs FIFO.
- **Savable-first dispatch: HELD.** Dec 28-30 accepts 9/127 on time; with
  capacity < intake reordering only moves misses. Revisit once fleet catches
  up (rerun deadline-miss-by-accept-day).
- **Closed: overnight idle-empty** = fleet-size symptom, Brogan's.
- **Disproved:** repeat orders at same location (exogenous); poll cadence
  drives idle; batching (4% same-site); materials mix; wait inflates
  materials; poller 44h floor; 40% searches fail; sched->dispatch queue;
  removal drain; inspection jobs.

## Saved query shapes (folder blocked; rebuild from these)
- fleet-budget-by-minute: ev = DISTINCT operator events minus
  REMOVAL_REQUESTED; iv via LEAD (end = current_timestamp); ticks =
  UNNEST(sequence(TIMESTAMP start, CAST(current_timestamp AT TIME ZONE 'UTC'
  AS timestamp), 15 MIN)) with_timezone(t,'UTC'); o = min acc/min sch per
  order (dt>=start-12d); w = ticks CROSS JOIN o SUM(acc<=t AND (sch null OR
  sch>t)); state TRANSIT/WORK/REMOVED/else IDLE; **precompute d=date(t),
  m=minute(t) as varchar columns** then GROUPING SETS ((d),(m),()). 7MB.
- transit-per-job-by-day: iv via LEAD over DISTINCT operator events; per
  date(s): count TRANSIT_STARTED, avg/approx_percentile transit min, avg
  WORK_STARTED min, count DISTINCT operator. 3MB.
- deadline-miss-by-accept-day: o = min acc/sch per order; latest snapshot
  sla_deadline (try(from_iso8601_timestamp)); per accept day: sched<=dl,
  sched>dl, unscheduled past/within dl vs current_timestamp. 2MB.
- accepts-by-poll-hour / daily-intake: DISTINCT order_events, min ts per
  order+type, count by hour or substr(occurred_at,1,10). 3-4MB.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/python for files. `gh issue view`: --comments OR
  --json. In zsh, `echo ======` errors; use `echo ---`.
- Top-level posts <=75 words; aim for 65. Report <=500 words: wc it
  (first draft usually ~560; write tight).
- Athena GROUP BY GROUPING SETS needs column refs, not expressions.
- WBR cost lands at resolve: a partial week with backlog understates $/acc.
- Check upstream intake before reading a demand/backlog/idle swing.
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
- Memory edits: use Write (full file), not Bash redirects.

## Run log
- 01-01 07:00 audit: 7 contacts (3 tracked #166x2/#227, 4 declined). #170
  commented (fleet 6). 3/10 queries. CPO_DAILY posted + reply (tagged
  Brogan). Board empty. No new ticket.
- 01-01 10:00 conv: empty inbox, no new RECEIVED contacts, board empty, no
  new Rex/Seth comments. 0/2 queries. No post.
- 01-01 13:00 conv: inbox had Brogan's thread reply (ack, no action
  needed) -> marked read. 1 new contact (Juniper, night-time hazard ETA)
  declined per route-wide reasoning, tied to #166 for own-order case.
  Board empty. No new Rex/Seth comments on any open issue. 0/2 queries.
  No post (nothing new to announce).

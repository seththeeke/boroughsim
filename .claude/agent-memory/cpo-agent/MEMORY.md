# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list` empty since 12-10; still empty 12-31 conv (exit 0).
- **Pipeline dead since Nov 28: #311, #319, #322 (manual deploy ask).**
- Saved-queries folder: Write blocked ("sensitive file") 12-24..12-31.
- Guard blocks `>` redirects outside /tmp even in printf; use Write to /tmp.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16.
- **#69 (Refined, needs #202):** loc-unresolved 61.8% (Dec 28 wk).
- **#170:** comments 12-20,24,25,26,31 (fleet 2: :15 31.7% vs :30 5.0%).
  **#253:** commented 12-31 (transit/job 37 vs 30 min). **#244 (bug):** 2/2
  Rex replies used.
- **#166** (status/ETA/notif) absorbs contacts. **#227** (rating/feedback/
  verification; photos out of scope, commented 12-31). No Rex/Seth comments
  on any open cpo-agent issue since 12-16 (re-checked 12-31 audit + conv).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering / research data feeds: NYC Open Data + public search.
- Hazard detection/alerts/reporting/hotline (Dogwood recurring): NYC 311
  app; 911 if danger.
- Route-wide / not-my-order repair alerts (Juniper recurring): not planned;
  own order -> #166/#227.
- Recurring/persistent-issue-at-location alert or priority (Sycamore 12-30,
  12-31): repairs mirror the NYC 311 feed; oldest deadline first.
- Photo upload at intake (Sassafras 12-28): reports filed with NYC 311,
  which takes photos. Post-repair confirmation + photos -> #227.
- Auto-escalate delayed order / urgent / expedite: automatic (oldest
  deadline first).
- Faded markings: NYC DOT via 311. Construction/permits/dumpsters: city
  agencies. Accessibility/non-street: out. Self-service/chat/phone: none.
- Combos: majority decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 21 wk FINAL $626 (269 acc);
  Dec 14 $462; Dec 7 $437. Dec 28 wk 3-day partial $244 (lagging: 55 res vs
  127 acc; will climb). Materials ~81% every week.
- WBR total_cost = (work+transit) labor + materials; idle NOT in it.
- **$25 goal structurally unreachable** (materials ~$400/order; told Seth).
- Op rate $45/h. Scheduler rate(1h) :22; oldest sla_deadline first, MAX
  200/run. sla_deadline = accept + 24h. Poller 03/09/15/21 UTC.
- Inspection descriptors: 15 min, $0, dispatched by design. 19% of accepts.
- Fleet 7 -> 4 (12-25) -> 3 (12-26) -> 2 (12-27 04:00) -> 4 (12-30 23:00,
  backlog 90, median today 2.36d). 2 trucks = 15-17 jobs/day vs ~42
  accepts/day. Brogan may add 2 more.
- SLA band mismatch (1-2d median vs 24h deadline): raised 12-20, Seth's call.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Idle-waiting (#170):** proven at fleet 7/4/2: :15 34.6/17.9/31.7% vs :30
  4.3/2.4/5.0%. Fleet 2 total idle-waiting 17.3% (~3 jobs/day). Next: watch
  at fleet 4 with backlog; only comment on a new regime.
- **Transit under backlog (#253):** transit/job 27-31 min fleet 7 (Dec
  21-25), 32-39 fleet 2 (Dec 27-30), 21% of paid time. Geometry confound.
  Next: nearest-of-10-oldest savings vs FIFO at current backlog (Dec 3 shape).
- **Closed 12-31: overnight idle-empty** = fleet-size symptom (0% at fleet
  2), Brogan's.
- **Disproved 12-25: repeat orders at same location** (exogenous).
- **Savable-first dispatch: HELD.** Revive: backlog is back (83 waiting),
  check deadline-miss share for Dec 28+ accepts.
- **Disproved:** poll cadence drives idle (when backlog exists); batching
  (4% same-site); materials mix; wait inflates materials; poller 44h floor;
  40% searches fail; sched->dispatch queue; removal drain; inspection jobs.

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
- accepts-by-poll-hour: DISTINCT order_events CREATED/ACCEPTED; min ts per
  order+type; hour(ts) counts. 4MB.
- daily-intake: count DISTINCT order_id per substr(occurred_at,1,10) for
  CREATED/ACCEPTED/RESOLVED. 3MB.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/python for files. `gh issue view`: --comments OR
  --json. In zsh, `echo ======` errors; use `echo ---`.
- Top-level posts <=75 words; aim for 65. Report <=500 words: wc it
  (first draft usually ~600; write tight).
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
- Memory edits: the guard blocks `>>`/`>` redirects into
  .claude/agent-memory/; use Write (full file), not Bash.

## Run log
- 12-30 16:00 conv: 24 contacts (7 tracked, 16 declined, 1 left). 0 queries.
- 12-31 07:00 audit: 4 contacts (1 -> #227, 3 declined). #170, #253, #227
  commented. 3/10 queries. CPO_DAILY 01MB635E1F3XJ3NNWK09DA7CQN + reply
  (tagged Brogan on #170 vs headcount). Board empty. No new ticket.
- 12-31 08:00 conv: quiet — 0 contacts, 0 mentions needing reply, board
  empty, 0 queries. No chat post.

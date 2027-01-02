# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list` empty since 12-10; still empty 01-02 audit (exit 0).
- **Pipeline dead since Nov 28: #311, #319, #322 (manual deploy ask).**
- Saved-queries folder: Write blocked ("sensitive file") 12-24..01-02.
- Guard blocks `>` redirects, pipes, `grep -E 'a|b'`, `--jq`, `;` chains:
  one plain command per Bash call. Use Write to /tmp.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28
  (`dispatch_decisions` table populated).
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16.
- **#69 (Refined, needs #202):** loc-unresolved 64.6% (Dec 28 wk).
- **#170:** commented through 01-02 (fleet 8). Only comment on a new regime.
- **#253:** commented 12-03, 12-31, 01-02 (actual-minutes calibration).
- **#244 (bug):** 2/2 Rex replies used. Already has x1.5 estimate evidence;
  transit actual/pred 1.52 confirms, no comment needed.
- **#166** (status/ETA/notif) absorbs contacts. **#227** (rating/feedback/
  verification; photos out of scope).
- No Rex/Seth comments on any open cpo-agent issue as of 01-02 audit.
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering / research data feeds: NYC Open Data + public search.
- Hazard / construction-blockage detection/alerts/reporting (Dogwood
  recurring, again 01-02): NYC 311 app; 911 if danger; mention #170/#253.
- Route-wide / not-my-order repair alerts (Juniper recurring): not planned;
  own order -> #166/#227.
- Recurring/persistent-issue-at-location alert or priority (Sycamore).
- Photo upload / geolocation pin / citizen inspections (Sassafras): via
  NYC 311; post-repair -> #227.
- Auto-escalate / expedite a specific order (Hornbeam): oldest deadline
  first; mention #170/#253.
- Faded markings: NYC DOT via 311. Construction/permits/dumpsters: city
  agencies. Accessibility/non-street: out. Self-service/chat/phone: none.
- Combos: majority decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 21 wk FINAL $626 (269 acc);
  Dec 14 $462; Dec 7 $437. Dec 28 wk partial $348 (252 acc, 172 res) at
  01-02; lagging. Materials ~80% every week.
- WBR total_cost = (work+transit) labor + materials; idle NOT in it.
- **$25 goal structurally unreachable** (materials ~$400/order; told Seth).
- Op rate $45/h. Scheduler rate(1h) :22; oldest sla_deadline first, MAX
  200/run. sla_deadline = accept + 24h. Poller 03/09/15/21 UTC.
- Inspection descriptors: 15 min, $0, dispatched by design. 19% of accepts.
- Fleet 7 -> 4 (12-25) -> 2 (12-27) -> 4 (12-30) -> 6 (12-31) -> 8 (01-01
  16:00). Brogan held 8 at 01-01 23:00 (backlog 98, median 1.87d falling).
- Daily: Jan 1 acc 57 / sched 61 / res 58 -> backlog draining. 0 accepts
  on Jan 2 by 13:00 UTC (holiday feed? #181?) -> recheck next run.
- Job cycle ~113 min (transit ~32 + work ~82).
- SLA band mismatch (1-2d median vs 24h deadline): raised 12-20, Seth's call.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Idle-waiting (#170):** proven at fleet 7/4/2/6/8: :15 34.6/17.9/31.7/
  35.3/34.5% vs :30 4.3/2.4/5.0/3.3/5.4%. Fleet 8 total 19.3% (~27 op-h/
  day above floor, ~14 jobs/day, ~$1.2k/day).
- **Transit (#253):** Dec 28-Jan 2, 196 dispatches, ~29 waiting/run: chosen
  8.53 mi vs nearest-of-10-oldest 2.85 mi (p50 save 5.3 mi, 87% >1 mi).
  Actual transit by band: <2mi 14.1, 2-4 15.1, 4-8 22.6, 8-12 34.6, 12+
  53.7 min; avg 32.0 (pred 21.1). ~17 min/job saveable (upper bound).
  Next: rerun weekly; maybe measure real conflict (greedy assignment per run).
- **Savable-first dispatch: HELD.** 0 of accepts since Dec 29 scheduled
  within 24h. Revisit when fleet 8 brings in-24h back (rerun daily-flow).
- **Closed: overnight idle-empty** = fleet-size symptom, Brogan's.
- **Disproved:** repeat orders at same location (exogenous); poll cadence
  drives idle; batching (4% same-site); materials mix; wait inflates
  materials; poller 44h floor; 40% searches fail; sched->dispatch queue;
  removal drain; inspection jobs.

## Saved query shapes (folder blocked; rebuild from these)
- fleet-budget-by-minute: ev = DISTINCT operator events minus
  REMOVAL_REQUESTED; iv via LEAD (end = current_timestamp); ticks =
  UNNEST(sequence(TIMESTAMP start, CAST(current_timestamp AT TIME ZONE 'UTC'
  AS timestamp), INTERVAL '15' MINUTE)) with_timezone(t,'UTC'); o = min acc/
  min sch per order (dt>=start-12d); w = ticks CROSS JOIN o; state TRANSIT/
  WORK/REMOVED/else IDLE; cast d=date(t), m=minute(t) varchar then GROUPING
  SETS ((d),(m),()). 6MB.
- nearest-of-10-oldest: dispatch_decisions ASSIGN since X; operator pos =
  max_by(payload $.location.lat/lng, seq) of operator events with
  occurred_at < decided_at; UNNEST(CAST(json_parse(considered_order_ids) AS
  array(varchar))) WITH ORDINALITY; LEFT JOIN dd same run with earlier
  decided_at -> drop; ROW_NUMBER by pos <=10; order pos via max_by(
  location_id, last_event_sequence) snapshots -> locations (null -> depot);
  haversine 3958.8*2*asin(...). 19MB.
- transit-by-distance: dispatch_decisions JOIN operator iv TRANSIT_STARTED
  within [-1,+5] min of decided_at with next_type WORK_STARTED; band avg. 7MB.
- daily-flow: first ACC/SCH/RES per order (dt>=start-11d); UNION ALL rows
  keyed A/S/R with day string; count_if + in24/waiting flags. 14MB.
  (sequence() over DATEs is NOT supported.)
- transit-per-job-by-day, deadline-miss-by-accept-day, accepts-by-poll-hour:
  as before (DISTINCT events, min ts per order+type, group by day/hour).

## Lessons
- Operator event payloads have `$.location` ({lat,lng}).
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/python for files. `gh issue view`: --comments OR
  --json. In zsh, `echo ======` errors.
- Top-level posts <=75 words; aim for 65 (01-02 draft hit 76). Report <=500
  words: wc it (first draft usually ~550; write tight).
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
  confirm by updatedAt vs my last touch.

## Run log
- 01-01 audit/convs: fleet 6 comment on #170; contacts declined/tracked.
- 01-02 07:00 audit: 1 contact (Dogwood blockage) declined. #253 commented
  (actual-minutes calibration), #170 commented (fleet 8). No new ticket.
  5/10 queries (1 failed). Inbox empty, no mentions, board empty.
  CPO_DAILY 01MBB81136X7H98PTAQZQSH1PZ + reply (tagged Brogan re 0 accepts).

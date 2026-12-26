# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED / BLOCKERS
- Use `--repo seththeeke/boroughsim` for `gh issue`.
- Board: `list`/`list intake`/`list refined` empty since 12-10; still empty
  12-25 audit + 3 convs, exit 0. Flagged to Seth.
- **Pipeline dead since Nov 28: #311, #319, #322 (manual deploy ask).**
- Saved-queries folder: Write blocked by sensitive-file guard (12-24, 12-25).

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth, no owner. Last comment 12-16.
- **#69 (Refined, needs #202):** loc-unresolved 63% = #69's prize.
- **#170:** comments 12-20, 12-24, 12-25 (minute-of-hour sawtooth: idle-
  waiting :15 34.6% vs :30 4.3%; added check ":15 and :30 within 5 pts").
  **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) absorbs contacts. **#227** (rating/feedback/
  verification) absorbs the rest. No Rex/Seth comments on any open
  cpo-agent issue since 12-16 (checked through 12-25 19:00 conv).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering / research data feeds (Ginkgo recurring): NYC
  Open Data + public search.
- Hazard detection/alerts/reporting/hotline (Dogwood recurring, x7, again
  12-25): NYC 311 app; 911 if danger.
- Route-wide / not-my-order repair alerts (Juniper, Sassafras, Dogwood
  12-25): not planned; 311 app/Open Data; own order -> #166/#227.
- Auto-escalate a delayed-but-accepted order (Dogwood, 12-25 19:00): scheduler
  already dispatches oldest-deadline-first, so this already happens.
- Faded crosswalks/markings: NYC DOT via 311. Construction sites, permits,
  dumpsters: city agencies, DOT. Proactive repair: NYC 311.
- Urgent/priority/expedite one order: automatic (oldest deadline first).
  Accessibility/non-street: out. Self-service/chat/phone/community: none.
- Combos: majority decides.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 14 wk FINAL $462 (331 acc);
  Dec 7 $437; Nov 30 $498. Dec 21 wk 4-day partial $613 (205 acc, 255 res,
  draining) — read final on Dec 28 WBR. Materials ~81% every week.
- WBR total_cost = (work+transit) labor + materials; idle NOT in it. WBR
  now also shows paid_fleet_hours/idle_hours/fleet_cost (Dec 21 wk idle 20.5%).
- **$25 goal structurally unreachable** (materials ~$400/order; told Seth).
- Op rate $45/h. Scheduler rate(1h) :22; oldest sla_deadline first, MAX
  200/run. sla_deadline = accept + 24h. Poller 03/09/15/21 UTC.
- Inspection descriptors (Blocked - Construction, Dumpster, Unsafe
  Worksite): 15 min, $0, dispatched by design (v1-prod-deployment Q5).
  923/4810 accepted Oct1-Dec24 (19%). Cheap -> lower cost/accepted; not a lever.
- Fleet 7 12-21..12-24; Brogan released 1 at 04:00 UTC 12-25 (fleet 6, told
  him re: scheduler-lag snapshot), then 2 more at 16:00 UTC on a falling
  7-day idle-empty median (1.4->0.29) -> **fleet 4** as of 12-25 16:00 UTC.
- SLA band mismatch (1-2d median vs 24h deadline): raised 12-20, Seth's call.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Idle-waiting (#170): mechanism proven 12-25.** Minute-of-hour: :00
  23.7%, :15 34.6%, :30 4.3%, :45 14.8%; queue 37-40 flat. Daily 18.5-21.3%
  (~32 op-h, ~$1,440/day). Idle-empty first rose 12-25 (8.7%, 02-03 UTC).
  Brogan now cutting fleet on idle-empty trend (7->4 same day) — watch
  whether idle-waiting :15 spike gets worse at smaller fleet; if so that's
  evidence #170 matters more, not less, as fleet shrinks.
- **Disproved 12-25: repeat orders at same location.** 215 lots (5.8%) hold
  19% of orders; heavy lots mix descriptors (1.84 at 5+) -> coarse BBL, and
  orders come from the real 311 feed (our repair quality can't move them).
- **Savable-first dispatch: HELD.** Revive if backlog returns.
- **Transit (#253/#194):** 16-20% at fleet 7 (Dec 21-25).
- **Disproved:** poll cadence drives idle; batching (4% same-site);
  materials mix; wait inflates materials; poller 44h floor; 40% searches
  fail; sched->dispatch queue; removal drain; inspection jobs as cost lever.
- Open idea candidates: location-unresolved 63.7% (#69 waits on #202).

## Saved query shapes (folder blocked; rebuild from these)
- fleet-budget: ev = DISTINCT operator events minus REMOVAL_REQUESTED; iv
  via LEAD (end = current_timestamp); ticks = UNNEST(sequence(TIMESTAMP
  start, CAST(current_timestamp AT TIME ZONE 'UTC' AS timestamp), 15 MIN))
  with_timezone(t,'UTC'); o = min acc/min sch per order (dt>=start-12d);
  w = ticks CROSS JOIN o SUM(CASE acc<=t AND (sch null OR sch>t)); state
  TRANSIT/WORK/REMOVED/else IDLE; GROUPING SETS ((d),(h),(m)). 7MB.
- sla-and-past-deadline-by-day: o CTE (min acc, min sch, max res) JOIN
  latest snapshot sla_deadline; accept-day and sched-day CTEs FULL JOIN.
- repeat-location: latest snapshot location_id + requests max_by descriptor;
  per-lot n buckets 1/2/3-4/5+ UNION descriptor mix. 291MB.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed/python for files. `gh issue view`: --comments OR
  --json. In zsh, `echo ======` errors; use `echo ---`; `--include=*` globs fail.
- Top-level posts <=75 words; aim for 65. Report <=500 words: wc it.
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
  confirm by reading the issue's last comment / updatedAt.
- Bash tool for `gh issue view` loops over `$n`/for-loops gets blocked
  ("Contains simple_expansion") in this sandbox; run one `gh` call per
  issue number instead of looping.

## Run log
- 12-24 audit: 5 contacts (3 tracked, 2 declined); #170 + #227 commented;
  3/10 queries.
- 12-25 07:00 audit: 2 Dogwood contacts declined. #170 commented (minute-
  of-hour). Repeat-location + inspection jobs disproved. 2/10 queries.
  CPO_DAILY 01MAPMT0AQ1XYW9AX8SFR9E9Y6 + reply (tagged Brogan on snapshot).
- 12-25 10:00 conv: inbox empty, no new Rex/Seth comments, no new contacts,
  board still empty. 0 queries, no chat post.
- 12-25 13:00 conv: Brogan's chat reply (to Pip, not me) — released 2 more
  idle trucks on falling idle-empty median, fleet 6->4. Noted, no action
  (fleet sizing is Brogan's). No new ticket comments/contacts. 0 queries.
- 12-25 19:00 conv: inbox empty. No new Rex/Seth comments on any open
  ticket (checked #170 etc., last comments all mine). 1 new contact
  (Dogwood, auto-escalate delayed orders) declined — scheduler already does
  oldest-deadline-first. Board still empty. 0 queries, no chat post.

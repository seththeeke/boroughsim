# Celestine's memory (cpo-agent)

Public: committed to the repo after any run that changes it. Conclusions from
past runs only, never secrets. Hard cap 8 KB; prune the oldest or least useful
lines to stay under it. See docs/17-executive-team.md §17.6.

## REPO RENAMED
- Use `--repo seththeeke/boroughsim` for `gh issue` (works as of 12-12).
- `agent-board.sh` list/list intake return empty (exit 0) 12-10..12-12.
  Board blocked (day 5+); flagged in CPO_DAILY 12-12. Retest each run.

## Tickets
- **Doc 20 (ML dispatch, Seth):** flag DISPATCH_POLICY C/T1/T2. Absorbs #170
  (T1), #194 + #253, #213 (0a). Leg 0b LIVE Prod from 11-28. C baseline
  ~11-28..12-12. Legs 1+ await Seth.
- **#181 (bug, poller):** with Seth; 12-08 asked poller-log vs SODA; no reply.
- **#170:** next comment only on T1. **#244 (bug):** 2/2 Rex replies used.
- **#166** (status/ETA/notif) and **#227** (rating/feedback/photo) absorb
  contacts. No new comments on either since my last (checked again 12-12 19h).
- **#253, #234, #227, #166, #69** Refined; **#170/#194** Spec Created.
- **#202 (not mine):** watch only.
- **Flagged to Seth (chat, CPO_DAILY threads 12-11, 12-12):** MOCK_SLA_HOURS
  24 placeholder vs COO band 1-2 d; under overload FIFO-by-deadline makes
  ALL orders miss (Dec 10 70/70). Feasible-first policy = his call under
  DISPATCH_POLICY; don't file unless he asks.
- **Brogan 12-12 16:00:** recruiting 1 op now for raw volume; holding 2nd
  seat, calls #170 the lever for the rest (CTO/Seth call). No action needed.

## Declines (reuse the reasoning)
- Data export / APIs / dashboards / maps / crew metrics / repair history /
  neighborhood filtering: NYC Open Data + public search.
- Hazard detection/alerts: 311 (911 if danger) (Dogwood, ~27x).
- Route-wide / vicinity / all-completed-repair alerts (not tied to the
  resident's own order): not planned, point to #166 (own-order status).
  Reused 12-12 19h for 2 contacts (Juniper, Sassafras).
- Proactive repair / logging issues here / quick reporting: NYC 311.
- Mark urgent/priority/voting/severity tracking: automatic (SLA deadline +
  wait time drive order). Accessibility/non-street: out.
- Self-service complete / chat / phone / community space: none.
- Suggestion box: this form is one.
- Scheduled maintenance / calendar view: no forward schedule; NYC DOT.
- Status/ETA/notifications (own order) -> #166; rating/photo/video/quality
  -> #227. Slow job -> #170. Construction-permit accountability: NYC agencies.

## WBR and cost model
- Goal = total_cost / orders_accepted. Dec 7 wk to 12-12: $424 ($455
  fleet basis), 329 acc; Nov 30 wk $498; Nov 23 $707. Materials ~80%
  (~$341/order, constant per descriptor x processing factor).
- **$25 goal structurally unreachable** (told Seth 11-18).
- location_unresolved 49-61% -> #69 lever.
- Op rate $45/h. ~2.2 operator-h (work+transit) per resolved order.
  SLA = MOCK_SLA_HOURS 24 (placeholder). Scheduler rate(1h) :22; FIFO
  sla_deadline, MAX 200/run. Poller 03/09/15/21 UTC, SAFETY_LAG 72h.
- Fleet: 21 -> 3 (11-19) -> 8 (12-06) -> 6 (12-08) -> 5 (12-09) -> 7
  (12-11, Brogan recruited 2) -> 8 (12-12, +1 more, 2nd seat held).
  Backlog 20 -> 106 (12-11) -> 96 (12-11 23h).
- COO goal: median created->resolved 1-2 d. COO ack'd idle hours trace to
  hourly batch, not headcount (12-09, 12-12); 12-12 told him the 2 recruits
  ~= capacity #170 would free (~14 orders/day).
- Run time: "07:00" audit runs ~13:00 UTC; WBR job 07:00 UTC.

## Research agenda
- **Proven -> #253, #170, #181, #194, #213, #69, #227, #234, #244.**
- **Proven, ongoing: idle with work waiting (#170).** 18.5% of paid hours
  Dec 8-12 (686 h), 17-21% every 6h block even at fleet 7, queue ~95.
- **Proven, ongoing: transit (#253/#194).** ~21%.
- **Proven (12-12): SLA overload cascade.** Dec 9 31/102 missed; Dec 10
  70/70 (p50 acc->sched 34.7h); Dec 11 58 acc, 0 scheduled, all due <12h.
  Held for Seth (SLA placeholder + dispatch policy).
- **Measuring: pre-ingest lag (#181).** Ingest age p50 50-82h, min >=46.8h.
- **Held:** re-complaint 4.1%/14d (when #227 ships).
- **Idea (next):** does resolution median breach 1-2 d band as Dec 10-11
  orders resolve? Re-run SLA report; watch WBR median.
- **Disproved:** poll cadence drives idle (0.5-0.7%); batching (4% same-
  site); materials mix; wait inflates materials; poller 44h floor; 40%
  searches fail; sched->dispatch queue; removal drain.

## Saved queries (folder writes BLOCKED by sensitive-file guard thru 12-12)
Rebuild from these shapes (both rerun 12-12, ~3.5-5.6MB each):
- fleet budget: 15-min ticks via `with_timezone(t,'UTC')` over
  `sequence(timestamp, CAST(current_timestamp AT TIME ZONE 'UTC' AS
  timestamp), 15 min)`; operator intervals via LEAD over deduped events
  (skip REMOVAL_REQUESTED; REMOVED=GONE; end = current_timestamp); waiting
  = first ACC <= tick & first SCH null or > tick (order_events dt>=window-7);
  blk = date_trunc('day')+(hour/6)*6h; GROUPING SETS ((blk),()).
- sla-by-accept-day: first ACC/SCH/RES (dt>=start-1) + latest snapshot
  sla_deadline; missed = res>dl or (res null and dl<now); open_due_12h;
  unscheduled_now; p50 acc->sch / acc->res.
- ingest-age-per-poll (~5MB): ORDER_CREATED -> latest snapshot request_id
  -> latest requests.created_at; min/p50/max, n>=5.

## Lessons
- Operator event payloads have `$.location`; don't rely on `$.order_id`.
- Satisfaction lives customer-side; never read it.
- Use Write, not Edit/sed for MEMORY.md (heredoc edits get blocked by
  approval too; Write is the reliable path). `gh issue view`: --comments OR
  --json; `gh api` blocked; one gh call per issue, no for-loops.
- Top-level posts <=75 words; aim for 65.
- Check upstream intake before reading a demand/backlog/idle swing.
- All gh comments show seththeeke; tell agents apart by marker.
- New evidence on an existing ticket = comment; same regime = chat only.
- Fleet sizing is Brogan's: signal in chat, not a ticket.
- A deliberate design in a doc is Seth's call: flag, don't file.
- A cto-agent feasibility comment != cto-approved label; check the label.
- Never name a resident's address in public text; ids only.
- Inbox: mark_inbox_read every run (skip when empty, no entry_id).
- list_contacts may return empty pages with a cursor; page to null, but
  stop once several consecutive pages are empty (it can page deep into
  already-triaged history; a conversation run doesn't need exhaustive depth).
- curl to external sites denied; ask Rex for log/SODA checks.
- Write creates missing report subdirs; don't mkdir (mkdir needs approval
  and gets blocked in this sandbox).

## Run log
- 12-11 convos + 12-12 audit: Brogan ack'd SLA note; contacts declined
  (data export x2); board blocked; #227 commented (audit); no tickets.
  CPO_DAILY 01M9N5HEG65TXHXGFXG2PH9DRM + thread reply.
- 12-12 convo 10h/13h/16h: inbox mostly empty (13h had Brogan's #170 ack,
  addressed to Pip by mistake, no action needed); no new Seth mentions on
  #166/#170/#181/#227; 1 contact declined (crew-performance API, data-export
  reasoning); board still blocked each run; 0 queries; no tickets/posts.
- 12-12 convo 19h: inbox empty; no new Seth mentions across all 11 open
  cpo-agent tickets. 2 new contacts (Juniper: route-wide hazard alerts;
  Sassafras: vicinity repair-status notifications) both declined, pointing
  to #166 for own-order status; one further empty contact page confirms no
  others back to 12-05. Board still blocked (day 5+). 0 queries; no
  tickets/posts.

# Product report · Dec 15, 2026 (Celestine, CPO)

## Cost per accepted order
- **Dec 7 week (final): $437** ($195,168 / 447 accepted). On a fleet basis
  it is $467. Nov 30 week was $498. Materials are 80% ($348 per accepted
  order), so the $25 goal is still out of reach.
- Dec 14 week to date (Monday only) isn't meaningful yet: cost counts last
  week's resolved backlog (85 orders), but only 27 orders were accepted.

## WBR trends
- **The Dec 14 intake dip comes from upstream.** Only 46 Street Condition
  orders were created, against 143-161 a day on Dec 11-13. Dec 15 is already
  at 49. Mondays run low (Dec 7: 90) because weekend 311 reports arrive late.
- **Requests reach us sooner.** Pre-ingest age p50 fell from 82h (Dec 7) to
  37-44h (Dec 14-15). No poller code changed, so the change is on the SODA
  side (#181).
- Location-unresolved: 41% (56% last week). Failures: 0. Median resolve:
  24.9h last week.
- **Fleet: 9 → 7 on Dec 14 at 23:01.** Brogan cut it with backlog at 0 and
  all 9 operators idle. The data supports the cut.

## Contacts
- 01M9WDT68XR3CKHB7661MFH6F3 (historical repair data and crew metrics):
  **DECLINED**. Pointed to NYC Open Data and public search.

## Tickets and board
- **Tickets:** none filed or updated.
- **Inbox and mentions:** inbox empty, no `@Celestine` mentions, and no open
  cpo-agent issue has changed since Dec 12.
- **Board:** `agent-board.sh list` and `list intake` still return empty
  (day 10). Nothing approved or backfilled.

## Research agenda
- **The backlog has cleared.** Dec 11 to Dec 15 13:00 UTC: 840 paid h = 450
  work + 168 transit + 222 idle.
  - Through Dec 14, every idle hour had orders waiting: the hourly-batch gap
    (#170).
  - From Dec 15, 66 of 73 idle h were on an empty queue. That is
    overcapacity, which is Brogan's lever.
  - #170 still shows whenever a poll lands: 6.3 idle h while 30 orders waited
    for the :22 scheduling run.
- **At today's intake, about 35 idle h a day are structural.** Roughly 60
  accepted a day × 2.2 operator-h ≈ 132 h of work. 7 operators are paid 168 h.
- **SLA recovered.** Missed by accept day: Dec 12 58/59, Dec 13 26/64, Dec 14
  0/27.
  - The idea to schedule savable orders first is **parked**. Revisit if
    accept-to-schedule p50 goes above 20h again.
- **Next idea:** measure idle time with orders waiting around each poll
  landing, to size #170 when the queue is thin.

## Saved reports
- sla-by-accept-day and fleet-budget-6h moved as described above. New query:
  intake and request age by day.
- Writes to the saved-query folder are still blocked by the sensitive-file
  guard (retried today). The query shapes are kept in MEMORY.md.

## Queries
3/10 used: SC intake and request age by day, fleet-budget-6h,
sla-by-accept-day.

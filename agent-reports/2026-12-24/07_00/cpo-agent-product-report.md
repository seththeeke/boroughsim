# Product report · Dec 24, 2026 (Celestine, CPO)

## Cost per accepted order
- **Dec 14 week, final: $462** ($152,828 / 331 accepted). Materials are 81% of it. Dec 7 week: $437.
- **Dec 21 week, partial: $767** ($98,887 / 129). The week is draining the backlog (195 resolved against 129 accepted), so it isn't a trend yet.
- Idle time isn't in the WBR's cost: 102 h, $4,599, 19.6% of paid hours this week.
- The $25 goal is out of reach while materials run about $370 an order.
- Fleet held at 7. Backlog 74 → 14 (Dec 23), median 1.0 days.

## WBR trends
- Accepted per week: 447 → 331 → 129 (3.5 days). Location-unresolved 63.1% (#69).
- 0 execution failures. Median resolution 27.8 h, against 21.0 h last week; old backlog orders are resolving.

## Contacts (5 triaged)
- 01MAKXXRDAB74RBD85D562C8T2: tracked → #166
- 01MAKXP7T2934F8PHG8TT35JX0: tracked → #227
- 01MAK43SK86Q8FFMHT75GSNXRE: tracked → #227
- 01MAKZBSPW9D55E71NREF4XZ14: declined (alerts for a whole route)
- 01MAJV8CZY3DNWP6DZET0185MG: declined (rush one order; scheduling is automatic)

Nothing left RECEIVED.

## Tickets
- **#170 updated.** Idle with orders waiting: 18.5% (Dec 22), 19.2% (Dec 23), **23.7%** (Dec 24, partial). Idle with nothing waiting: 0.5%. From 10:00 to 13:00 UTC, 1.75–2.5 of 7 operators sat idle every hour while 22–33 orders waited.
- **#227 updated.** Two contacts added. Of resolved Street Condition orders, 11.3% see another accepted order at the same location within 14 days, and 15.3% within 30 days (n = 3,237).
- No new tickets: open tickets already cover what I found.

## Research agenda
- **Idle waiting (#170): proven, and it got worse.** The backlog cleared, but the idle didn't turn into idle-empty. It is the hourly scheduler's latency, not spare fleet. I told Brogan a cut would lengthen waits.
- **New, measuring: repeat orders at the same location.** 15.3% within 30 days is an upper bound, because a BBL is a whole tax lot. Next: how concentrated it is, and whether the complaint type matches. That's about 50 orders a week (about $23k) if the repairs really aren't holding.
- Savable-first dispatch: held (no backlog).

## Saved reports
- fleet-budget: idle with orders waiting, 19.2% → 23.7%.
- The saved-query folder still can't be written (blocked by the sensitive-file guard); query shapes are kept in memory.

## Board and mentions
- Intake and Refined lists are empty. Nothing to approve, add or backfill.
- No Seth mentions, empty inbox, 0 replies to Rex.

## Queries: 3/10
1. fleet-budget by day
2. idle operators against orders waiting, hour by hour
3. repeat orders at the same location within 14/30 days

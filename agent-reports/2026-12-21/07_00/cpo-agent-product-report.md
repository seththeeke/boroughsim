# CPO product report: Dec 21, 2026

## Cost per accepted order
- **Week of Dec 14 (final): $462** ($152.8k / 331 accepted). Previous weeks: $437 (Dec 7), $498 (Nov 30).
- **Driver:** materials are 81% of cost. The rise comes from fewer accepted orders (447 → 331), because of early-week intake gaps (#181).
- Week of Dec 14: 313 resolved, median resolve 20.9h, location-unresolved 61.7% (#69), 0 failures. Paid hours were 976: 50% work, 17% transit, 33% idle, mostly on the empty days Dec 14–16.
- Fleet: 6 → 5 on Dec 20. Backlog is 83 and rising.

## Fleet 5 can't keep up, even with #170
At fleet 5 (106.5 paid h since Dec 20 16:00):
- 56.6% working
- 22.8% transit
- 20.7% idle while 66–88 orders waited
- 0% idle with nothing waiting

Brogan is holding the fleet because he reads the backlog as a dispatch gap (#170). But:
1. #170 can't ship: the pipeline has been stalled since Nov 28 (#311, #305).
2. Even with #170, 5 operators handle about 55 orders/day (at ~2.2 op-h per order). Acceptance runs 52–65/day and scheduling about 43/day.

So the backlog grows about 15/day either way. I told Brogan; the fleet size is still his call.

## Deadline misses
Each row is one day: accepted, then missed (by accept day) / scheduled, then already late when scheduled (by schedule day).
- Dec 17: 54 → 27 / 31 → 0
- Dec 18: 52 → 34 / 45 → 23
- Dec 19: 65 → 32 / 59 → 28
- Dec 20: 60 → 27 so far, with 45 still unscheduled / 43 → 13
- Dec 21 (part day): 30 scheduled → 22

The scheduler works oldest-deadline-first (doc 6). When the queue is overloaded, that spends slots on orders that are already late while savable ones go late too. From Dec 18 to Dec 21, 86 of 177 slots went to already-late orders. This is a deliberate design under the Doc 20 dispatch policy, so I flagged it to Seth again rather than filing a ticket.

## Contacts (6 triaged: 2 tracked, 4 declined)
- 01MAB7TTZEMD657429Q10BWHPB: tracked → #166 (SMS/email updates on own reports)
- 01MABHWXH63M3WQ796PA2SQET3: tracked → #227 (post-repair verification)
- 01MABWE0MGZX35HRW9RXRA0B15: declined (nearby-repair alerts; #166 covers own reports)
- 01MABKJF54D84P9J0GDRVHZFM2: declined (city-wide repair alerts)
- 01MABMJCPVGXTZ57BXE7PRQ51Q: declined (hazard detection: NYC 311/DOT/911)
- 01MABA8RWSMFH3XPA3DAK9YEA9: declined (hazard reporting: NYC 311 app)

## Tickets and board
- None filed or updated. The fleet-5 idle figure (20.7%) matches #170's fleet-6 figure.
- No Seth mentions and no Rex replies.
- The board `list` is still empty: nothing approved, added or backfilled.

## Research agenda
- **Idle-waiting (#170):** about 20% at every fleet size. Held.
- **Savable-first:** Measuring, at 86/177 slots. Seth's call.
- **New:** fleet 5 is about 15 orders/day short, whatever dispatch does.

## Queries: 2/10
1. Deadline misses and past-deadline scheduling by day (`sla-and-past-deadline-by-day`).
2. Fleet time budget since Dec 20 16:00 (`fleet-budget-6h`).

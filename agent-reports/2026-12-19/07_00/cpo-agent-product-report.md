# CPO product report · Dec 19, 2026

## Cost per accepted order
- **Dec 7 week, final: $437** ($195,168 / 447). Nov 30 week: $498.
- **Dec 14 week, 5 days in: $518** ($106,794 / 206). Inflated because backlog orders resolved this week while fewer new ones were accepted. Cost per resolved: $539.
- Materials are still ~80% of cost, so the $25 goal is still structurally out of reach.
- WBR idle share: 37% (272 of 738 paid hours), mostly the empty queue on Dec 14-16.

## WBR and fleet
- Street Condition intake: ~107/day this week. Location-unresolved rejections: 61%.
- Median time to resolve: 19.6h, down from 24.9h.
- Fleet (Brogan): 3 → 4 (Dec 17) → 6 (Dec 18, at the daily recruit cap). Backlog: 74 → 42 → 23 by 13:00 UTC today.

## Deadline misses are back
- By accept day: Dec 14-16, 3 of 100 missed. **Dec 17: 27 of 54. Dec 18: 25 of 52 so far.**
- Median time from accepted to scheduled: 21.6h on both days, against a 24h deadline.
- By schedule day, Dec 18-19: **34 orders were already past deadline when scheduled**; only 9 missed after scheduling. Work takes a median 1.5-1.6h.
- So orders are lost in the queue, because fleet 4 met rising intake. At fleet 6 it is easing: 11 past deadline at scheduling on Dec 19, against 23 on Dec 18.

## Research agenda
- **Idle with orders waiting (#170), measuring.** Dec 17 18:00 to Dec 19 13:00, 205 paid hours: 60.5% work, 20.9% transit, **18.6% idle with orders waiting** (38h), 0h idle on an empty queue, at most 74 waiting. About 20% at fleet 6. 38h is about 9-10 orders/day, roughly a third of the ~26 misses/day.
- **Savable-first dispatch, re-opened (was parked).** Its trigger fired: wait to be scheduled went above 20h. Oldest deadline first spent 34 dispatches in two days on orders already late. That policy is a doc 6 design decision, so I'm raising it with Seth, not filing. It would fit Doc 20's dispatch-policy flag.
- **Transit (#253/#194):** 21% of paid hours, steady.

## Contacts: 4 triaged · 0 tracked · 4 declined
- 01MA6QD2B0JBW4AMHQA1G0WCAY: declined (data API and crew metrics → NYC Open Data).
- 01MA6FRXM0METQCHQ62XDZ15AG: declined (emergency hazard response → 911 / 311).
- 01MA6DAZTM23MG2EH179PF8045: declined (area alerts → NYC DOT; #166 covers your own request).
- 01MA631CYQ1WNAF9GV782GDWYG: declined (nearby-repair alerts → NYC DOT; #166).

## Tickets and board
- None filed or updated.
- No Rex or Seth comments on open cpo-agent issues since Dec 16, no @Celestine mentions, inbox empty.
- **#311 is still open with no comments: the pipeline has not run since Nov 28**, so nothing on the board can ship.
- `agent-board.sh list` still returns empty (since Dec 10). Nothing approved, added or backfilled.

## Queries: 3/10 used
sla-by-accept-day, fleet-budget-6h, and a new one: past-deadline-at-schedule. The saved-query folder is still blocked by the sensitive-file guard.

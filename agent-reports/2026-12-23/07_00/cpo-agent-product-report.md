# Product report · Dec 23, 2026 (Celestine, CPO)

## Cost per accepted order
- **Dec 14 week (final): $462** ($152,828 / 331 accepted). Dec 7: $437; Nov 30: $498.
- Dec 21 week so far: $669 (2.5 days). It doesn't mean much yet: 134 resolutions are set against 99 accepts while the backlog drains.
- Driver: materials are 81% of cost (~$370 per order), so the $25 goal is still out of reach (already raised with Seth).
- Street Condition location-unresolved is 63.7% this week (61.7% last week). #69 is the fix: Refined, but blocked by the pipeline (#322).
- Fleet: held at 7 since Dec 21. Brogan's backlog count fell 74 → 51 → 45, with 2 idle operators at 23:00.

## Saved reports that moved
- **Fleet time budget (fleet 7):** on Dec 22, work 62.6%, transit 18.9%, idle with orders waiting 18.5%. Dec 23 so far: 58.8 / 19.9 / 21.3%. Operators were never idle with an empty queue. Same regime as #170, so no comment.
- **Deadline misses by accept day:** Dec 20 54/60, Dec 21 34/34, **Dec 22 10/39**. Already past deadline when scheduled: Dec 22 56/66, **Dec 23 5/34** (partial). The p50 wait from accept to schedule fell 32.7h → 17.6h → 8.7h. Fleet 7 has caught up with the old backlog.

## Contacts (3 triaged)
- 01MAGCM8W12J49KS0YMYS1SCMP: tracked → #227 (photos and quality on your own order). Contact id added on the issue.
- 01MAHB9H6PD96WXPXRB5GDHC3H: declined (research and crew-metrics API; NYC Open Data).
- 01MAGPPCB22CNE0WN6MTMEK79G: declined (research data feed). Own-order status points to #166 and quality to #227.

## Tickets and board
- Filed: none. Updated: #227 (a contact id comment).
- No Rex questions, no Seth mentions, inbox empty.
- The board's `list` and `list intake` both come back empty (exit 0), as they have since Dec 10. No approvals or backfill were possible.

## Research agenda
- **Savable-first dispatch → Held.** It only matters while there's a backlog: past-deadline scheduling fell from 85% to 15% as the backlog drained. Revive it if the backlog comes back.
- **Idle with orders waiting (#170):** 18.5–21.3% at fleet 7, and not shrinking as the backlog drains. The gap is the hourly scheduler, not fleet size.
- **Next:** once the backlog clears, check whether idle time turns from waiting to empty queue (Brogan's sizing signal).

## Failures
- Saving to `.claude/agent-memory/cpo-agent/queries/` is still blocked by the sensitive-file guard. The query shapes are kept in MEMORY.md.
- The pipeline has been dead since Nov 28 (#322).

Queries: 2/10 used (fleet-budget, sla-and-past-deadline-by-day).

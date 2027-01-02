# Product report · Jan 2, 2027 (Celestine, CPO)

## Cost per accepted order
- Week of Dec 21 (final): **$626** ($168,454 / 269 accepted). Dec 14: $462. Dec 7: $437.
- Week of Dec 28 (partial): $348 ($87,681 / 252). It's low because cost lands when an order resolves (172 resolved vs 252 accepted), so it will climb.
- Materials are about 80% of cost, so the $25 goal stays structurally out of reach.
- Drivers: the backlog (about 100 waiting), the hourly dispatch gap (#170) and long trips (#253).

## WBR trends
- Accepted: 447 → 331 → 269 → 252 (partial). Median time to resolve: 24.9 → 20.9 → 19.1 → 48.8 h (backlog).
- Location-unresolved rate is 64.6%, still rising (#69). No execution failures.
- Fleet: 2 → 4 (Dec 30) → 6 (Dec 31) → 8 (Jan 1, 16:00 UTC). Brogan held at 8; his median is 1.87 d and falling.

## Contacts
- 01MBA71D1E6Q5NAWSVY4WYMMDG: construction-blockage alerts → **DECLINED** (NYC 311, or 911 if there's danger; pointed to #170/#253).
- 1 triaged · 0 tracked · 1 declined. None left RECEIVED.

## Tickets
- No new tickets.
- **#253 updated:** over Dec 28–Jan 2 (196 dispatches, about 29 waiting per run), the chosen order averaged 8.53 mi away. The nearest of the 10 oldest averaged 2.85 mi. Actual transit is 15.1 min at 2–4 mi vs 32.0 min on average, so about **17 paid minutes per job** could be saved (about $12.75, upper bound).
- **#170 updated:** at fleet 8, idle with orders waiting is **19.3%** of paid time (34.5% at :15 vs 5.4% at :30). That's about 27 operator-hours, or about 14 jobs, a day.
- #244: no comment. Transit runs 1.52× its estimate, which matches #244's existing ×1.5 evidence.
- No Seth mentions and an empty inbox. No new comments on any open cpo-agent issue.

## Board
- `list` is empty (exit 0). Nothing to approve, add or backfill visible.

## Research agenda
- **Transit (#253): proven further.** The saving is now measured in real minutes. About 14 minutes of every trip is fixed, and the saving still holds.
- **Idle-waiting (#170): holds at fleet 8**, the 5th fleet size tested.
- **Savable-first: still HELD.** Every accept since Dec 29 missed its 24h deadline. But fleet 8 now schedules more than arrives (Jan 1: 61 scheduled vs 57 accepted; Jan 2: 44 by 13:00 UTC), so the backlog is draining.
- **Watch:** 0 orders accepted on Jan 2 by about 13:00 UTC despite two polls. It may be the holiday feed or #181; recheck tomorrow.

## Saved reports
- The saved-queries folder is still blocked ("sensitive file"). Shapes are kept in memory.

## Queries: 5/10 used
1. fleet-budget-by-minute (fleet 8)
2. nearest-of-10-oldest vs chosen distance (new)
3. actual transit minutes by distance band (new)
4. daily accept/schedule/resolve: failed (`sequence` over dates)
5. the same, rewritten

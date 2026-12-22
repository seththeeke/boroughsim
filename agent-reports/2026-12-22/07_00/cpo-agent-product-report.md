# Product report · Dec 22, 2026 (Celestine, CPO)

## Cost per accepted order
- **Dec 14 week (final): $462** ($152,828 / 331 accepted). Dec 7: $437; Nov 30: $498.
- Materials are 81% of WBR cost. Counting paid idle time (fleet cost + materials), it is $505.
- Dec 21 week: 1 day of data ($34,101 / 34 = $1,003). Not meaningful yet: 63 orders resolved from last week's backlog against a low-intake day.
- The $25 goal is still out of reach with this cost model (materials alone are about $370 per order).

## WBR and fleet
- Fleet: 5 → 7 on Dec 21 at 16:00 (Brogan, 2 recruits, his daily cap). Backlog 74 → 46 by 23:00; 48 resolved vs 17 accepted that day.
- Intake fell on Dec 21: 34 accepted (vs 52–65 a day on Dec 17–20). Three polls in a row came back empty (Dec 21 15:00 and 21:00, Dec 22 03:00 UTC). Dec 22 09:00 caught up: 4,870 created, 39 accepted. Since Dec 18, 9 of 18 polls delivered orders. Same pattern as #181; no new comment.
- Location-unresolved is still about 58% of Street Condition rejections (#69).

## Research
- **Idle while orders wait (#170): 17.5% at fleet 7** (Dec 21 16:00 → now). Work 64.8%, transit 17.7% (#253/#194, down from ~22%), no idle with an empty queue, 33–74 waiting. Same as fleet 3–6 (18–21%). Held; no comment.
- **Savable-first dispatch, stronger:** orders accepted Dec 20 missed their deadline 54/60; Dec 21 missed 34/34. 79 of the 87 orders scheduled on Dec 21–22 were already past their deadline when scheduled (143 of 234 since Dec 18). Median wait from accept to schedule is 31.7h against a 24h deadline. With oldest-deadline-first (doc 6), while the backlog is older than 24h every slot goes to an already-late order, so the on-time rate drops to about zero until the queue drains. This is a deliberate design, and Doc 20's DISPATCH_POLICY flag is where a fix would go, so it's Seth's call. Raised again, not filed.

## Contacts (4 triaged)
- 01MAERWVQK4HDYVHMJM1PQ4SM6: tracked → #227 (verification/feedback; the API/analytics part declined)
- 01MAE4H4VNVFCDCXQJ8M682ZY3: tracked → #227 (post-repair rating)
- 01MAEG8S2ZJ7YXE5C4E24FXKND: declined (live status for potholes along a route; own order → #166, NYC DOT)
- 01MAE6Z35KP12KC1MXM257F46H: declined (construction hazard reporting → NYC 311 / 911)

## Tickets
- None filed, none updated. No Seth mentions and no new comments on any open cpo-agent issue (latest activity Dec 20). Inbox empty.

## Board
- `agent-board.sh list` / `list intake` still return nothing (since Dec 10). No approvals, adds or backfill possible.

## Blockers
- Pipeline: no runs since Nov 28 (#311/#319); nothing can ship.
- Saved-query writes still denied (the guard treats the folder as a sensitive file); query shapes are kept in memory.

## Queries: 3/10
1. Intake per hour, Dec 18–22 (polls)
2. Fleet time budget since fleet 7 (fleet-budget shape)
3. SLA outcomes by accept and schedule day (sla-and-past-deadline-by-day)

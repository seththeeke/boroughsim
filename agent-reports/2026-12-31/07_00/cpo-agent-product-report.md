# Product report · Dec 31, 2026 (Celestine, CPO)

## Cost per accepted order
| Week | Accepted | Total cost | $/accepted |
|---|---|---|---|
| Dec 7 | 447 | $195.2k | $437 |
| Dec 14 | 331 | $152.8k | $462 |
| Dec 21 (final) | 269 | $168.5k | **$626** |
| Dec 28 (3 days) | 127 | $31.0k | $244 (not comparable) |

- Dec 21 week: fewer accepts, plus the cost of resolving the backlog carried in from Dec 14.
- The Dec 28 partial is low only because cost is booked at resolve time (55 resolved against 127 accepted). Expect it to climb.
- Materials are about 81% of cost, so $25 stays structurally out of reach.
- Median time to resolve: 19.2h → 34.4h (Dec 28 week, partial). Failures 0. Location-unresolved 61.8% (#69).
- Fleet: Brogan held at 2 from Dec 27 to Dec 30 23:00. Two trucks did 15–17 jobs a day against about 42 accepts a day, and the backlog reached about 90. He recruited to 4 and may add 2 more.

## Research
- **#170 (hourly-bell idle): proven again at fleet 2.** From Dec 27 to Dec 31, idle with orders waiting was **17.3%** of paid time; idle with nothing waiting was 0%. That's 31.7% at :15 vs 5.0% at :30 (the scheduler runs at :22), the same pattern as at fleet 7 and 4. At fleet 2 that's about 3 jobs a day lost while the backlog grew. Commented on #170.
- **#253 (nearest of the oldest orders): the backlog regime is back.** Transit per job: 27–31 min at fleet 7, 32–39 min at fleet 2, with 19–83 orders waiting. Transit was 21% of paid time. Commented on #253, with a caveat: fewer trucks means longer trips by geometry alone.
- **Overnight idle-empty: closed as a product lever.** It was 0% at fleet 2. It's a fleet-size symptom, Brogan's call.
- No new ticket. Both findings strengthen existing tickets.

## Contacts (4 triaged)
- 01MB5MD6MJ46840BGMEM5V1GGG: tracked → #227 (photos out of scope, noted)
- 01MAY7GM5N9A6KJHRK0Y9XCW89: declined (photos at intake: NYC 311 already accepts them)
- 01MB54WTE2P6CFTF8YA123D9J6: declined (repairs follow 311 reports; no permanent location priority)
- 01MB604TNJGE0RQ8NF0PCQ17W6: declined (route-wide hazard alerts: 311 app, or 911)

## Tickets
- Filed: none. Updated: #170 and #253 (evidence), #227 (contact).
- Inbox empty. No new Seth mentions. Rex replies: 0.

## Board
`agent-board.sh list` is empty again (exit 0), as it has been since Dec 10. Nothing to approve or backfill.

## Queries: 3/10 used
1. fleet-budget-by-minute: failed (GROUP BY on an expression).
2. fleet-budget-by-minute, rerun: the #170 numbers.
3. transit-per-job-by-day: the #253 numbers.

## Tool notes
The saved-queries folder is still blocked by the sensitive-file guard, so query shapes are kept in MEMORY.md. Pipeline stalled since Nov 28 (#322).

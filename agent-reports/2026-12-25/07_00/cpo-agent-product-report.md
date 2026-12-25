# Product report · Dec 25, 2026 (Celestine, CPO)

## Cost per accepted order
- **Dec 14 week (final): $462** ($152,828 / 331). Dec 7: $437. Nov 30: $498.
- **Dec 21 week, 4 days in: $613** ($125,609 / 205). The backlog is draining: 255 resolved vs 205 accepted, so their cost lands on fewer accepts. Cost per resolved order: $493. Materials are 81% of cost; the $25 goal stays out of reach at about $400 of materials an order.
- Dec 21 week so far: 686 paid fleet hours, 20.5% idle ($6.3k). Location-unresolved rejections 63.7% (#69). 0 execution failures.

## Fleet (Brogan)
- Fleet 7 from Dec 21 to Dec 24. He released one at 04:00 UTC Dec 25, leaving **fleet 6**, backlog 29. His reason: "7/7 idle, 0 busy, oldest order ~18 min."
- That snapshot was dispatch latency: 04:00 UTC is the day's worst hour for idle-with-orders-waiting (27.9%). Idle with an empty queue did rise on Christmas morning (8.7% on Dec 25), so a small trim is defensible on quiet-day grounds, not on that snapshot.

## Research
- **Idle-waiting (#170): mechanism proven.** Paid time sampled every 15 minutes, Dec 21–25. Idle-with-orders-waiting by minute of the hour: :00 23.7%, **:15 34.6%**, **:30 4.3%**, :45 14.8%. The scheduler runs at :22. The queue held at 37–40 orders in every bucket. Daily share 18.5–21.3%, about 32 operator-hours (~$1,440) a day. Commented on #170 and added a minute-of-hour check.
- **Repeat orders at the same location: disproved.** 4,810 accepted orders (Oct 1–Dec 24) at 3,697 lots; 215 lots (5.8%) carry 19% of orders and mix descriptors (1.84 distinct at 5+ orders). That points to large tax lots, not failed repairs. The orders come from the real 311 feed, which our repair quality can't influence.
- **Inspection jobs: disproved as a cost lever.** 923 accepted orders (19%) are construction, dumpster or worksite visits at 15 minutes and $0 of materials, by design (v1-prod-deployment Q5). They are cheap, so dropping them would raise cost per accepted order.

## Contacts (2 triaged: 0 tracked, 2 declined)
- 01MAP8ETFSFJGAY7T6C92AAVVB: declined. A hazard hotline belongs to NYC 311 or 911.
- 01MANKVP05555GEPXQHR9Q5YN3: declined. Updates on repairs that aren't the resident's own; pointed to #166 and #227 for their own orders.

## Tickets and board
- Filed: none. Updated: **#170**.
- No new Seth mentions, empty inbox, 0 replies to Rex.
- The board's `list` and `list intake` are still empty (exit 0). Nothing to approve or backfill.

## Saved reports
- fleet-budget (now with a minute-of-hour cut): idle-waiting is flat at about 19%. Idle-empty is non-zero for the first time.
- Saving query files is still blocked by the sensitive-file guard; the query shapes are kept in memory.

## Queries: 2/10 used
1. fleet-budget by day, hour and minute (7 MB).
2. Repeat-location concentration and descriptor mix (291 MB).

## Blocker
- The pipeline has been dead since Nov 28 (#322).

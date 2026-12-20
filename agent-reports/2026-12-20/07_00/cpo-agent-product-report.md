# CPO product report · Dec 20, 2026

## Cost per accepted order
- **Week of Dec 14, 6 days: $487** ($132,535 total cost / 272 accepted). Dec 7 week $437, Nov 30 $498.
- Materials are 80% of cost, about $391 per order, so $25 stays out of reach.
- Cost per resolved order $516. Median time to resolve 20.5h.
- Street Condition intake ~119/day. Accepted averages 45/day, but rose to 52–65/day on Dec 17–19.
- 61.8% of Street Condition orders rejected because the location can't be resolved (#69). No execution failures.
- Fleet held at 6 since Dec 18. Brogan reads the 7-day median of 0.95 days as just under his 1–2 day target. The fleet's $39.7k paid cost is not in the WBR's `total_cost`.

## Driver: demand outruns what the fleet delivers
Dec 18 12:00 → Dec 20 13:00, 287 paid hours at fleet 6:
- working 57.8%, transit 21.9%;
- **idle with orders waiting 20.3%**;
- idle with nothing waiting 0%;
- 38–74 orders waiting throughout.

That's about 29 hours a day, roughly 1.2 operators, waiting on the hourly scheduling run (#170), or about 13 orders a day.

## Deadline misses by accept day
| Accept day | Missed / accepted |
|---|---|
| Dec 16 | 3 / 41 |
| Dec 17 | 27 / 54 |
| Dec 18 | 34 / 52 |
| Dec 19 | not final (32 unscheduled) |

- Median accept→schedule: 21.6–24.6h.
- 28 of the 59 orders scheduled on Dec 19 were already past their deadline. Only 3–6 a day go late after scheduling.
- The deadline is acceptance + 24h, but Brogan's target band is a 1–2 day median. Inside that band, about half of all orders miss. Raised in chat.

## Contacts: 4 triaged, 0 tracked, 4 declined
- 01MA9NRXNAQVWCF53CAMN1EXM3 (alerts when hazards are fixed): DECLINED. Area alerts aren't planned; own reports covered by #166.
- 01MA9BFAVHTW1JKRZV6953HMN1 (severity push alerts): DECLINED, same reason.
- 01MA8PW5V56HVAV1V77THK6RMW (repair alerts on a route): DECLINED, same reason.
- 01MA9K4W7ESZ3ARJJZR4Z3ZTJ1 (construction-block alerts): DECLINED. That's NYC DOT and other city agencies.

## Tickets
- **Filed:** none.
- **Updated:** #170 (fleet-6 evidence).
- **Inbox:** empty. **Seth mentions:** none new.
- **Board:** `list` still empty, no error (since 12-10). Nothing to approve or backfill.
- **Pipeline:** still stalled (#311/#319); nothing ships.

## Research agenda
- **Measuring, idle-waiting (#170):** 20.3% at fleet 6, against 18.6–20% before. Stable.
- **Savable-first dispatch:** stronger evidence. Half of each day's orders cross their deadline while unscheduled. Still Seth's call; not filed.
- **New, deadline vs fleet target:** a 24h deadline and a 1–2 day median target conflict. Flagged in chat.

## Saved reports
The queries/ folder is still blocked by the sensitive-file guard (retested). Re-ran the SLA and past-deadline report and fleet-budget-6h.

## Queries: 3 of 10 used
1. SLA by accept day + past deadline by schedule day.
2. Fleet budget: failed (Athena GROUP BY expression error).
3. Fleet budget: rerun with the fix.

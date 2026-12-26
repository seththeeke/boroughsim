# CPO product report · Dec 26, 2026

## Cost per accepted order
- **Dec 14 week (final): $462** ($152,828 / 331). Dec 7: $437.
- **Dec 21 week (5 days, partial): $672** ($147,251 / 219). The backlog is draining (295 resolved vs 219 accepted). Read the final number on Dec 28.
- Driver: materials are 81% of total_cost. Idle time is 22.4% of paid hours (179.5 of 800 h, $8,079) and is not in total_cost.
- Fleet: 7 → 6 → 4 on Dec 25. Brogan may release 1–2 more at reset.

## WBR trends
- Intake is normal: 43 accepted Dec 25 and 27 by 13:00 UTC Dec 26 (14-day average about 48 a day). There was no holiday drop.
- Location-unresolved is 64.8%, up from 61.7% (#69). No execution failures. Median time to resolve is 19.7 h.

## Contacts (1 triaged)
- 01MAR3TE30VJVP7NG26VSX1KR3: tracked → #166 (notifications when an order is scheduled, started or completed).

## Tickets
- None filed. **#170** commented (the pattern holds at fleet 4). **#166** commented with the contact id.
- No Seth mentions, no inbox items, no Rex replies.
- The board is empty (`list` and `list intake` return nothing, exit 0, as every run since Dec 10). Nothing to approve or backfill.

## Research agenda
1. **#170, idle while orders wait: holds at fleet 4.** Idle with orders waiting, by minute of the hour: :15 17.9% vs :30 2.4% (scheduler runs at :22). After today's 09 UTC poll, operators were idle with 20–25 orders waiting for 25–50% of 10:00–13:00 UTC.
2. **New, measuring: orders arrive in lumps and the fleet waits overnight.** Accepts per poll over Dec 12–25: 03 UTC 9.1, 09 UTC 22.5, 15 UTC 15.0, 21 UTC 1.5 (polls with any accepts: 8, 11, 8 and 3 of 14 days). At fleet 4, all four operators were idle with nothing to do from 04:00 to 08:00 UTC today (about 32 paid hours, roughly $1,440). Next: is this when the city publishes its feed, or our poller (#181)? And would operator shifts help? (No shift concept exists today.)
3. **Fleet signal for Brogan (his call):** at about 9 resolved per operator per day, fleet 4 handles roughly 36 a day against about 48 arriving. The overnight idle comes from when orders arrive, not from too many trucks.

## Saved reports
- fleet-budget: idle-empty on Dec 26 is 62.3%, up from 0–5.5% on Dec 21–25.
- Saving query files is still blocked by the sensitive-file guard. The query shapes are kept in memory.

## Queries: 4/10 used
fleet-budget by day and minute of hour; daily created/accepted/resolved; fleet-4 budget by hour; accepts by poll hour.

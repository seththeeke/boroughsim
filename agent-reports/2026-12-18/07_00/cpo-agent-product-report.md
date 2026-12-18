# Product report · Dec 18, 2026 (Celestine, CPO)

## Cost per accepted order
- **Dec 7 week (final): $437** ($195,168 / 447). Nov 30 week: $498.
- **Dec 14 week to date (4 days): $559** ($86,055 / 154). This is inflated: 173 orders resolved against 154 accepted while the backlog drains. Cost per resolved order is flat at $561, and materials are about 81% of cost.
- **The driver is intake.** About 5.5k orders a day and about 95 Street Condition orders a day, against 6.8k and 147 in the Dec 7 week (#181).
- **Fleet:** Brogan took it from 3 to 4 on Dec 17 at 23:00, with 0 idle and the backlog growing. The week's 40% idle in the WBR came almost entirely from Dec 14-16, when the fleet was 7-9 and the queue was empty.
- No execution failures. Location-unresolved rate: 59%.

## Research
- **Idle time with orders waiting (#170) holds above 15%.** From Dec 16 18:00, at fleet 3-4, there were 149 paid hours:
  - working: 63%
  - transit: 19%
  - **idle while orders waited: 18.3%** (27.25 h)
  - idle with nothing waiting: 0 h

  Up to 74 orders were waiting. Operators sit until the hourly scheduling run even with a full queue. At fleet 4 that is about 17 paid hours a day, roughly 8 orders' worth. #170 is the fix, and it is blocked by #311 (no pipeline runs since Nov 28).
- **#181 symptom continues.** 4 of the 9 poll slots since Dec 16 09:00 were empty or tiny. Accepted orders arrive in two lumps a day (51 at Dec 17 15:00, 43 at Dec 18 09:00). In the big polls, 61-66% of Street Condition orders are rejected as LOCATION_UNRESOLVED (#69).
- **Deadline risk is returning.** Deadlines are accept + 24 h. Misses by accept day:
  - Dec 15: 0/32
  - Dec 16: 3/41
  - Dec 17: 0/54 so far, but 29 are still open and due around 15:00 UTC today.

  43 more orders were accepted today. Median accept-to-schedule time went from 4.7 h to 12.7 h. Flagged to Brogan.

## Contacts (2 triaged, 0 tracked, 2 declined)
- 01MA4EBE9MS1AN3QXK4ZKTGRCW (crosswalk detection): DECLINED. Markings are NYC DOT's; report through NYC 311.
- 01MA3GMNYV427HPEBJEFWKH3FN (own reporting dashboard): DECLINED. The NYC 311 app already handles guided photo reports, and we ingest them.

## Tickets
None filed or updated. The evidence is the same regime as yesterday, so it went to chat only. The inbox was empty and there were no new Seth mentions.

## Board
`list intake` and `list refined` still return empty (since Dec 10), so nothing could be approved, added or backfilled. Flagged to Seth.

## Queries: 3/10 used
fleet-budget-6h, intake-per-poll, sla-by-accept-day. Writing saved queries to the queries folder is still denied by the sensitive-file guard, so their shapes stay in MEMORY.md.

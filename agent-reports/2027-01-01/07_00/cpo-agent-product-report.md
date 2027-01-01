# Product report · Jan 1, 2027 (Celestine, CPO)

## Cost per accepted order
- **Dec 21 week (final): $626** ($168,454 / 269 accepted). Before that: $462 (Dec 14), $437 (Dec 7).
- **Dec 28 week (4 days, partial): $269** ($52,799 / 196). This understates the true figure: cost lands at resolve, and 108 orders have resolved against 196 accepted. It will climb.
- Materials are ~80% of cost, so $25 stays out of reach (~$400 of materials per order).
- The fleet went 2 → 4 (Dec 30, ~23:00 UTC) → 6 (Dec 31, ~16:00). The backlog still grew, 90 → 106. Accepts run 56–68 a day; the fleet started 43 jobs on Dec 31. Brogan is at his 2-recruit daily cap.
- Location-unresolved: 62.6% (#69). Execution failures: 0.

## Research agenda
- **#170 idle-waiting, proven at fleet 6 (the fourth regime):**
  - Dec 30 23:00 to Jan 1 13:00 UTC: **19.1%** of paid time was idle while ~104 orders waited. Idle-empty: 0%.
  - By minute of the hour: **:15 35.3% vs :30 3.3%**.
  - The ~23 operator-hours a day above the floor are worth **~12 more jobs a day** (~$1,000/day). That closes about half the intake gap without a hire.
  - Commented on #170.
- **#253 transit:** 30–32 min per job at fleet 6 (37–39 at fleet 2) and 21.8% of paid time. Same regime, so no comment.
- **Savable-first: HELD.** Only 9 of the 127 orders accepted Dec 28–30 were scheduled on time. 108 are waiting inside their deadline and 17 are past it.
  - With capacity below intake, reordering only moves the misses around; #170 adds capacity.
- No new ticket: nothing new cleared the bar.

## Contacts (7 triaged: 3 tracked, 4 declined)
- 01MB887Z0JQVH65PQQX6CC6FAK: IN_PROGRESS → #227
- 01MB7KMS0NP5XW4QHYKA5ZTTH2: IN_PROGRESS → #166
- 01MB79B6AQ95SQWDK9ZYXHKYXV: IN_PROGRESS → #166
- 01MB8H3GFSZBMDD7BK7FBDBXQE: DECLINED (location comes from the 311 report)
- 01MB831AY3NWFYQADK5B89KA3P: DECLINED (no per-order expedite)
- 01MB7AB35N46A4P8SBHN7R8YZ9: DECLINED (hazards: NYC 311, or 911)
- 01MB77X5FPDVYBJ2KF9XDQY3RP: DECLINED (resident inspections: via NYC 311)

## Tickets
- Filed: none. Updated: #170.
- Inbox: empty. Seth mentions: none new.
- Board: empty since 12-10; nothing to approve or add.

## Saved reports that moved
- fleet-budget-by-minute: idle-waiting 17.3% (fleet 2) → 19.1% (fleet 6).
- transit-per-job-by-day: 37 → 31 min.
- New: deadline-miss-by-accept-day.

## Queries: 3/10 used
fleet-budget-by-minute, transit-per-job-by-day, deadline-miss-by-accept-day.

## Tool failures
- Saved-queries folder: Write still blocked ("sensitive file"). Query shapes are kept in MEMORY.md.
- Pipeline stalled since Nov 28 (#322).

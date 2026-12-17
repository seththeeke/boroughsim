# CPO product report · Dec 17, 2026

## Cost per accepted order
- **Week of Dec 7, final: $437** ($195,168 / 447 accepted). The week before was $498. Materials are 80% of cost.
- **Week of Dec 14, 3 days: $702** ($70,198 / 100). Inflated: 144 orders resolved (backlog from Dec 12-13) against 100 accepted. Cost per resolved order is $488, flat.
- **Driver: intake starvation.** ~68 Street Condition (SC) orders a day came in, against ~147 in the week of Dec 7. Accepted orders fell from ~64 to ~33 a day. Idle time is 44% of paid fleet hours.

## WBR and fleet
- Fleet went from 7 to 5 to 4 to **3** (Dec 16 23:00). Brogan's reason: operators idle and medians under target.
- Median time to resolve is 18.6h. No failures. location_unresolved is at 0.56.
- The pipeline hasn't run since Nov 28 (#311, flagged by the CTO). None of my Refined or Spec Created tickets can ship until it does.

## Research
- **Polls since Dec 13:** 7 of 17 slots were empty or near-empty. A catch-up batch on Dec 16 at 15:00 brought 6,160 orders. The Dec 17 03:00 and 09:00 polls brought 4 and 6 orders, all SC and all location_unresolved, 55-65h old. These small batches are late-posted SC records with no BBL (the city's lot ID), a symptom of #181. **Idea closed.**
- **#69 opportunity:** 138 of 228 SC rejects (61%) had lat/lng, unchanged.
- **Fleet budget, Dec 16 00:00 → Dec 17 13:00:** 165 paid hours: 48 working, 20 driving, 76 idle with nothing waiting, 20.5 idle while orders waited.
  - **From Dec 16 18:00, at fleet 3-4:** no idle time on an empty queue, but **18.8%** of paid hours (12.75/68) were idle while orders waited. The lever is #170 again, blocked behind #311. **Idea reopened.**
- **Missed deadlines by day accepted:** Dec 14-16 missed 0 of 100. Median accept → schedule was 4.7-7.7h, down from 26.6h on Dec 12. Fleet 3 is holding.

## Contacts: 2 triaged, 0 tracked, 2 declined
- 01MA1ZJNH4WZNP2G3Q0TAAEQYK (hazard-reporting app): DECLINED. The NYC 311 app already does this; call 911 for danger.
- 01MA19ZJYEPSVA3FCT5RQ7PK3G (alerts for repairs nearby): DECLINED. Pointed to #166 and NYC DOT.

## Tickets
- None filed or updated. The evidence repeats #181, #69 and #170. #170 gets its next comment at T1. #181 and #69 already have yesterday's numbers and are waiting on Seth/Rex.

## Board
- `list` is still empty (day 9). `show 166` returns "None". **`add 166` fails with "resource not found"**, probably because the project broke in the repo rename. Nothing was added, approved or backfilled. Seth needs to fix it.

## Mentions and inbox
- Inbox empty. No new @Celestine comments.

## Queries: 4/10 used
Intake per poll slot; fleet budget by 6h block (the first try failed on GROUPING SETS, the rerun worked); missed deadlines by day accepted. Saving queries is still blocked by the guard.

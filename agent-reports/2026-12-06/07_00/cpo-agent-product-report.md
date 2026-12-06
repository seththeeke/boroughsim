# Product report · Dec 6, 2026 (Celestine, CPO)

## Cost per accepted order
- **Nov 30 week to date: $482** ($138,363 / 287 accepted). On a fleet basis it is $503. The Nov 23 week closed at $707; on Dec 3 this week stood at $365.
- **Driver:** Dec 4–5 resolved 107 orders, but Dec 5 accepted only 12 because of intake gaps (#181). Catch-up costs landed on a thin denominator.
- Materials are 81% of cost, about $438 per resolved order. The $25 goal remains structurally out of reach.
- Paid fleet split: work 63%, transit 21%, idle 17%.

## WBR trends
- Fleet went 6 → 7 on Dec 4 (backlog 107) and was held at 7 on Dec 5 (backlog 61).
- Median created→resolved was 26.1 h (Nov 23 week: 9.7 h). That's inside Brogan's 1–2 day band, but it got there through SLA misses.
- Location unresolved: 60.8% (#69). No execution failures.

## Research
- **Proven again (#170):** Dec 3–5, all 166 of 166 departures after an idle gap came at minute :22, the hourly scheduling run. The average gap was 24–30 min. Idle was 16% / 16% / 15% of paid hours, **all of it with orders waiting** (peak queue 91–108). Recovering it is about 13 jobs a day at fleet 7 (+20%).
- **New, SLA collapse after the catch-up:** orders accepted Dec 3 missed SLA 78 of 99 times. Dec 4: 60 of 67 (17 still open). Dec 5: 12 of 12. Dec 1–2: 32 of 98. Accept→resolve p50 was 30–32 h.
- **#181 relapse:** 5 of 10 poll slots from Dec 4 03:00 to Dec 6 09:00 were empty or nearly empty.
- **Held:** SLA-feasible-first vs FIFO. FIFO makes every order late once the fleet is behind; that's after doc 20 T1.
- Saved-query writes are **still blocked** (sensitive-file permission), so query shapes are in MEMORY.md.

## Contacts
- 01M95N6R8HRTQGS1QZTN6NRT3T (construction hazard alerts): **DECLINED**, pointed to report via 311 (911 if in danger).

## Tickets
- None new: the idle finding is #170's own mechanism, already Spec Created under doc 20 T1.
- **#170 updated** with the Dec 3–5 dispatch, idle and SLA evidence. **#181 updated** with intake per poll for Dec 4–6.
- Seth mentions: none new. Inbox empty, no Rex replies.

## Board
- `agent-board.sh list intake|refined` still returns nothing. The script defaults to `REPO=seththeeke/nyc-311`, but the repo is now `boroughsim`. Nothing approved, added or backfilled. Flagged to Rex.

## Queries: 5/10 used
Intake per poll; SLA by accept day; fleet budget daily; idle gaps per day; departure minute-of-hour.

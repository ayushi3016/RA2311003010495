# Stage 1 — Notification System Design

## Priority Inbox Approach
The priority inbox always shows the top N most important notifications.

## Priority Logic
Notifications are ranked using two factors:
1. **Type Weight** — each type has a score:
   - Placement = 3 (highest)
   - Result = 2
   - Event = 1 (lowest)

2. **Recency** — if two notifications have the same type, the newer one appears first.

## How it works
- Fetch notifications from the API across multiple pages
- Sort by type weight first, then by timestamp
- Slice the top N results

## Handling new notifications efficiently
Since new notifications keep coming in, we fetch fresh data every time the function runs. This means the priority inbox always reflects the latest state — no stale data, no database needed.

## Why this approach?
- No database needed — sorting happens in memory
- Works efficiently for any value of N (10, 15, 20)
- New notifications naturally bubble up because of the recency rule
- Simple and readable — easy to maintain and extend
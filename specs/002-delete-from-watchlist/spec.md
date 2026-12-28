# Feature Specification: Delete a pair from the watchlist

**Feature Branch**: `002-delete-from-watchlist`

## User story

As a trader, I want to remove one currency pair from my current watchlist without disturbing the others.

## Acceptance scenarios

1. Given the original five pairs, each row has a Delete button that identifies its pair.
2. When I delete GBP/USD, its row disappears and the count changes to “Showing 4 of 4 pairs”.
3. The remaining rows are EUR/USD, USD/JPY, EUR/GBP and AUD/USD, in that order.

## Scope

Deletion applies to the current session. Persistence and undo are out of scope.

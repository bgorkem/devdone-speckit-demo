# Feature Specification: FX Watchlist & Filter Board

**Feature Branch**: `001-fx-watchlist`

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "FX Watchlist and Filter Board with seeded pairs, group filters, search, and add pair"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Initial watchlist load (Priority: P1)

A trader opens the FX Watchlist and sees the five seeded pairs with bid, ask, daily change, group tags, and a visible count.

**Why this priority**: The board is useless unless the seeded watchlist loads with a deterministic count.

**Independent Test**: Open the page and confirm the heading, the five pair symbols, and `Showing 5 of 5 pairs`.

**Acceptance Scenarios**:

1. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** FX Watchlist is visible
2. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** Showing 5 of 5 pairs is visible
3. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** EUR/USD is visible
4. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** GBP/USD is visible
5. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** USD/JPY is visible
6. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** EUR/GBP is visible
7. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** AUD/USD is visible

---

### User Story 2 - Filter by group (Priority: P1)

A trader filters the board with the `All`, `G10`, and `Cross` buttons. Visible rows and the count update to match the selected group.

**Why this priority**: Group filters are the primary way to narrow the seeded board.

**Independent Test**: Click `G10`, `Cross`, then `All` and confirm the visible pairs and count.

**Acceptance Scenarios**:

1. **Given** the FX Watchlist page is open, **When** the user clicks G10, **Then** Showing 4 of 5 pairs is visible
2. **Given** the FX Watchlist page is open, **When** the user clicks G10, **Then** EUR/GBP is hidden
3. **Given** the FX Watchlist page is open, **When** the user clicks Cross, **Then** Showing 1 of 5 pairs is visible
4. **Given** the FX Watchlist page is open, **When** the user clicks Cross, **Then** EUR/GBP is visible
5. **Given** the FX Watchlist page is open, **When** the user clicks Cross, **Then** EUR/USD is hidden
6. **Given** the FX Watchlist page is open, **When** the user clicks G10, **When** the user clicks All, **Then** Showing 5 of 5 pairs is visible

---

### User Story 3 - Search and clear filters (Priority: P2)

A trader searches by pair symbol with the `Search pairs` input and resets the board with `Clear filters`.

**Why this priority**: Search is the second filter path and must restore the full board.

**Independent Test**: Type `EUR/USD` in `Search pairs`, confirm the count, then click `Clear filters`.

**Acceptance Scenarios**:

1. **Given** the FX Watchlist page is open, **When** the user fills Search pairs with EUR/USD, **Then** Showing 1 of 5 pairs is visible
2. **Given** the FX Watchlist page is open, **When** the user fills Search pairs with EUR/USD, **Then** EUR/USD is visible
3. **Given** the FX Watchlist page is open, **When** the user fills Search pairs with EUR/USD, **Then** GBP/USD is hidden
4. **Given** the FX Watchlist page is open, **When** the user fills Search pairs with EUR/USD, **When** the user clicks Clear filters, **Then** Showing 5 of 5 pairs is visible

---

### User Story 4 - Add a new pair (Priority: P2)

A trader adds a pair with the `Pair` input, the `Group` select, and the `Add pair` button. The list and count update.

**Why this priority**: Adding a pair proves the board is not a static table.

**Independent Test**: Enter `NZD/USD`, choose `G10`, click `Add pair`, and confirm the new row and count.

**Acceptance Scenarios**:

1. **Given** the FX Watchlist page is open, **When** the user fills Pair with NZD/USD, **When** the user selects G10 from Group, **When** the user clicks Add pair, **Then** NZD/USD is visible
2. **Given** the FX Watchlist page is open, **When** the user fills Pair with NZD/USD, **When** the user selects G10 from Group, **When** the user clicks Add pair, **Then** Showing 6 of 6 pairs is visible

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Given the FX Watchlist page is open, When the watchlist loads, Then FX Watchlist is visible
- **FR-002**: Given the FX Watchlist page is open, When the watchlist loads, Then Showing 5 of 5 pairs is visible
- **FR-003**: Given the FX Watchlist page is open, When the watchlist loads, Then EUR/USD is visible
- **FR-004**: Given the FX Watchlist page is open, When the user clicks G10, Then Showing 4 of 5 pairs is visible
- **FR-005**: Given the FX Watchlist page is open, When the user clicks Cross, Then Showing 1 of 5 pairs is visible
- **FR-006**: Given the FX Watchlist page is open, When the user fills Search pairs with EUR/USD, Then Showing 1 of 5 pairs is visible
- **FR-007**: Given the FX Watchlist page is open, When the user clicks Clear filters, Then Showing 5 of 5 pairs is visible
- **FR-008**: Given the FX Watchlist page is open, When the user fills Pair with NZD/USD, When the user selects G10 from Group, When the user clicks Add pair, Then Showing 6 of 6 pairs is visible

### Key Entities

- **FX Pair**: A currency pair with symbol, group tag (`G10` or `Cross`), bid rate, ask rate, and daily change.
- **Watchlist**: The in-memory list of FX pairs shown on the board, starting with five seeded pairs.
- **Filter State**: The active group button and search text that decide which pairs are visible.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On first load the trader sees all 5 seeded pairs and the count `Showing 5 of 5 pairs`.
- **SC-002**: Group filters change the visible rows and the count in one click.
- **SC-003**: Searching `EUR/USD` leaves one visible pair; `Clear filters` restores 5 of 5.
- **SC-004**: Adding `NZD/USD` updates the list and the count to `Showing 6 of 6 pairs`.

## Assumptions

- Rates are deterministic seeded values; no live market feed is required.
- Seeded groups: EUR/USD G10, GBP/USD G10, USD/JPY G10, EUR/GBP Cross, AUD/USD G10.
- A newly added pair uses bid `1.0000`, ask `1.0002`, and daily change `+0.00%`.
- Persistence across reloads is out of scope.
- Authentication is out of scope.

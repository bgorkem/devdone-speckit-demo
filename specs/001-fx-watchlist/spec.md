# Feature Specification: FX Watchlist & Filter Board

**Feature Branch**: `001-fx-watchlist`

**Created**: 2026-12-26

**Status**: Draft

**Input**: User description: "FX Watchlist and Filter Board with seeded pairs, group filters, search, and add pair"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Initial watchlist load (Priority: P1)

A trader opens the board and sees the seeded pairs and the count.

**Why this priority**: The board is useless unless the seeded watchlist loads.

**Independent Test**: Open the page and confirm the heading, a seeded pair, and the count.

**Acceptance Scenarios**:

1. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** FX Watchlist is visible
2. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** Showing 5 of 5 pairs is visible
3. **Given** the FX Watchlist page is open, **When** the watchlist loads, **Then** GBP/USD is visible

---

### User Story 2 - Filter by group (Priority: P1)

A trader filters the board with `All`, `G10`, and `Cross`.

**Why this priority**: Group filters are the main way to narrow the board.

**Independent Test**: Click `G10`, `Cross`, then `All` and confirm the count.

**Acceptance Scenarios**:

1. **Given** the FX Watchlist page is open, **When** the user clicks G10, **Then** Showing 4 of 5 pairs is visible
2. **Given** the FX Watchlist page is open, **When** the user clicks Cross, **Then** Showing 1 of 5 pairs is visible
3. **Given** the FX Watchlist page is open, **When** the user clicks G10, **When** the user clicks All, **Then** Showing 5 of 5 pairs is visible

---

### User Story 3 - Search and clear filters (Priority: P2)

A trader searches by pair symbol and resets the board with `Clear filters`.

**Why this priority**: Search must narrow the board and then restore it.

**Independent Test**: Type `EUR/USD` in `Search pairs`, then click `Clear filters`.

**Acceptance Scenarios**:

1. **Given** the FX Watchlist page is open, **When** the user fills Search pairs with EUR/USD, **Then** Showing 1 of 5 pairs is visible
2. **Given** the FX Watchlist page is open, **When** the user fills Search pairs with EUR/USD, **When** the user clicks Clear filters, **Then** Showing 5 of 5 pairs is visible

---

### User Story 4 - Add a new pair (Priority: P2)

A trader adds a pair with `Pair`, `Group`, and `Add pair`.

**Why this priority**: Adding a pair proves the board is not a static table.

**Independent Test**: Enter `NZD/USD`, choose `G10`, click `Add pair`, and confirm the new row and count.

**Acceptance Scenarios**:

1. **Given** the FX Watchlist page is open, **When** the user fills Pair with NZD/USD, **When** the user selects G10 from Group, **When** the user clicks Add pair, **Then** NZD/USD is visible
2. **Given** the FX Watchlist page is open, **When** the user fills Pair with NZD/USD, **When** the user selects G10 from Group, **When** the user clicks Add pair, **Then** Showing 6 of 6 pairs is visible

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST show `Showing 5 of 5 pairs` on load
- **FR-002**: When G10 is selected, the system MUST show `Showing 4 of 5 pairs`
- **FR-003**: When Cross is selected, the system MUST show `Showing 1 of 5 pairs`
- **FR-004**: When Search pairs is EUR/USD, the system MUST show `Showing 1 of 5 pairs`
- **FR-005**: When Clear filters is clicked, the system MUST show `Showing 5 of 5 pairs`
- **FR-006**: When NZD/USD is added as G10, the system MUST show `Showing 6 of 6 pairs`

### Key Entities

- **FX Pair**: A currency pair with symbol, group, bid, ask, and daily change.
- **Watchlist**: The in-memory list of pairs, starting with five seeded pairs.
- **Filter State**: The active group and search text.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On first load the trader sees `Showing 5 of 5 pairs`.
- **SC-002**: A group filter changes the count in one click.
- **SC-003**: Searching `EUR/USD` leaves one pair; `Clear filters` restores the full count.
- **SC-004**: Adding `NZD/USD` updates the count to `Showing 6 of 6 pairs`.

## Assumptions

- Rates are deterministic seeded values; no live market feed is required.
- Seeded groups: EUR/USD G10, GBP/USD G10, USD/JPY G10, EUR/GBP Cross, AUD/USD G10.
- A newly added pair uses bid `1.0000`, ask `1.0002`, and daily change `+0.00%`.
- Persistence and authentication are out of scope.

# Research: FX Watchlist & Filter Board

## Stack

- Decision: React + Vite + TypeScript at the repository root.
- Rationale: Constitution requires this stack; Vite preview serves CI on port 4173.
- Alternatives considered: Next.js (unnecessary server); static HTML (weaker component model).

## Deterministic data

- Decision: Hard-code five seeded pairs with fixed bid, ask, and daily change.
- Rationale: Spec Kit scenarios and DevDone checks need the same values on every load.
- Alternatives considered: Live FX API (non-deterministic, extra network).

## Locator uniqueness

- Decision: Unique visible strings for count, pair symbols, buttons, and labels. Group tags use `Group G10` / `Group Cross` so they do not duplicate the `G10` and `Cross` buttons.
- Rationale: DevDone acts only when exactly one visible match exists.
- Alternatives considered: Duplicate `G10` text on buttons and tags (ambiguous locators).

## DevDone install

- Decision: CI installs `devdone@0.1.0` from npm into a separate tool directory.
- Rationale: Constitution requires a clean app lockfile and npm-only consumption.
- Alternatives considered: Adding `devdone` to app `package.json` (pollutes lockfile).

## New pair defaults

- Decision: Added pairs use bid `1.0000`, ask `1.0002`, daily change `+0.00%`.
- Rationale: Spec assumptions need a deterministic add path without a market feed.
- Alternatives considered: Reject unknown symbols (would block the add-pair story).

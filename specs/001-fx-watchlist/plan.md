# Implementation Plan: FX Watchlist & Filter Board

**Branch**: `001-fx-watchlist` | **Date**: 2026-12-26 | **Spec**: [spec.md](./spec.md)

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Build a deterministic FX Watchlist & Filter Board as a React + Vite + TypeScript
single-page app. The board seeds five pairs, supports group filters, search,
clear, and add-pair, and exposes unique visible text plus unambiguous ARIA
names so DevDone locators never hit duplicate matches. Pull requests run the
published `devdone@0.1.0` Spec Kit gate.

## Technical Context

**Language/Version**: TypeScript 5.x, Node 22

**Primary Dependencies**: React 19, Vite 6, published `devdone@0.1.0` (CI only)

**Storage**: In-memory React state; no persistence

**Testing**: `npm run build`; DevDone browser verification against Vite preview

**Target Platform**: Modern Chromium via Vite preview on `http://127.0.0.1:4173`

**Project Type**: Single-page web application

**Performance Goals**: First paint of the seeded board without network I/O

**Constraints**: Unique visible text; unique accessible names; clean `npm run build`; lockfile excludes DevDone

**Scale/Scope**: One board, five seeded pairs, four user stories

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- I. Clean React + Vite + TypeScript: Vite app under `src/`, `npm run build`.
- II. Accessible Deterministic UI: labels `Search pairs`, `Pair`, `Group`; buttons `All`, `G10`, `Cross`, `Clear filters`, `Add pair`; unique pair symbols and count text.
- III. Clean Builds: `npm ci` + `npm run build`; DevDone installed outside the app lockfile.
- IV. DevDone Spec Kit Gate: `.github/workflows/devdone-gate.yml` on `pull_request`.
- V. Spec Kit Traceability: this plan follows `spec.md`.

Post-design re-check: same gates; no violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-fx-watchlist/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui.md
└── tasks.md
```

### Source Code (repository root)

```text
index.html
package.json
package-lock.json
tsconfig.json
tsconfig.app.json
tsconfig.node.json
vite.config.ts
src/
├── main.tsx
├── App.tsx
├── App.css
├── index.css
├── data/pairs.ts
├── types.ts
└── vite-env.d.ts
.github/workflows/devdone-gate.yml
README.md
```

**Structure Decision**: Single Vite React TypeScript app at the repository root.
No backend. CI serves `vite preview` on port 4173.

## Locator Contract

Every DevDone target MUST match exactly one visible element:

| Control | Role | Accessible name | Unique visible text |
| --- | --- | --- | --- |
| Heading | heading | FX Watchlist | FX Watchlist |
| Count | status | Watchlist count | Showing N of M pairs |
| Filter All | button | All | All |
| Filter G10 | button | G10 | G10 |
| Filter Cross | button | Cross | Cross |
| Search | textbox | Search pairs | Search pairs (label) |
| Clear | button | Clear filters | Clear filters |
| Pair field | textbox | Pair | Pair (label) |
| Group field | combobox | Group | Group (label) |
| Add | button | Add pair | Add pair |
| Pair symbol | cell or text | EUR/USD etc. | EUR/USD etc. |

Row group tags MUST NOT repeat the filter button text. Tags render as
`Group G10` and `Group Cross`. Rate cells use unique strings such as
`Bid 1.0842`, `Ask 1.0844`, and `Change +0.12%`.

## Complexity Tracking

No constitution violations.

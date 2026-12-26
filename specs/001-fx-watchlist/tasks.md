---

description: "Task list for FX Watchlist & Filter Board"
---

# Tasks: FX Watchlist & Filter Board

**Input**: Design documents from `/specs/001-fx-watchlist/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Not requested in the feature specification. Verification is `npm run build` plus the DevDone gate.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Single project: `src/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create Vite React TypeScript project files `package.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, and `index.html`
- [X] T002 Install React and Vite dependencies and generate `package-lock.json`
- [X] T003 [P] Add `.gitignore` for `node_modules/`, `dist/`, and `.devdone/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types and seeded data that every user story depends on

- [X] T004 Create `src/types.ts` with `FxPair` citing `data-model.md` fields `FxPair.symbol`, `FxPair.group`, `FxPair.bid`, `FxPair.ask`, and `FxPair.dailyChange`
- [X] T005 Create seeded watchlist in `src/data/pairs.ts` citing `data-model.md` `FxPair.symbol` and `FxPair.group`
- [X] T006 [P] Add base styles in `src/index.css` and `src/App.css`
- [X] T007 Mount the React app in `src/main.tsx` and `src/vite-env.d.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Initial watchlist load (Priority: P1) 🎯 MVP

**Goal**: Show the five seeded pairs and `Showing 5 of 5 pairs`

**Independent Test**: Open the page and confirm the heading, five symbols, and count

### Implementation for User Story 1

- [X] T008 [US1] Render heading `FX Watchlist` and status count in `src/App.tsx`
- [X] T009 [US1] Render the seeded pair table with unique bid/ask/change text in `src/App.tsx` citing `data-model.md` `FxPair.bid`, `FxPair.ask`, and `FxPair.dailyChange`

**Checkpoint**: User Story 1 is fully functional and testable independently

---

## Phase 4: User Story 2 - Filter by group (Priority: P1)

**Goal**: Filter visible rows with `All`, `G10`, and `Cross`

**Independent Test**: Click each group button and confirm rows and count

### Implementation for User Story 2

- [X] T010 [US2] Add group filter buttons `All`, `G10`, and `Cross` in `src/App.tsx` citing `data-model.md` `FilterState.group`
- [X] T011 [US2] Display row tags as `Group G10` and `Group Cross` in `src/App.tsx` citing `data-model.md` `FxPair.group`

**Checkpoint**: User Stories 1 and 2 both work independently

---

## Phase 5: User Story 3 - Search and clear filters (Priority: P2)

**Goal**: Search by pair symbol and reset with `Clear filters`

**Independent Test**: Search `EUR/USD`, then clear filters

### Implementation for User Story 3

- [X] T012 [US3] Add `Search pairs` input in `src/App.tsx` citing `data-model.md` `FilterState.query`
- [X] T013 [US3] Add `Clear filters` button that restores group `All` and empty query in `src/App.tsx`

**Checkpoint**: User Stories 1 through 3 are independently functional

---

## Phase 6: User Story 4 - Add a new pair (Priority: P2)

**Goal**: Add a pair with `Pair`, `Group`, and `Add pair`

**Independent Test**: Add `NZD/USD` as `G10` and confirm `Showing 6 of 6 pairs`

### Implementation for User Story 4

- [X] T014 [US4] Add `Pair` input, `Group` select, and `Add pair` button in `src/App.tsx` citing `data-model.md` `FxPair.symbol` and `FxPair.group`
- [X] T015 [US4] Append new pairs with default bid/ask/change from `src/data/pairs.ts` citing `data-model.md` `FxPair.bid`, `FxPair.ask`, and `FxPair.dailyChange`

**Checkpoint**: All user stories are independently functional

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Build verification, docs, and the CI gate

- [X] T016 Update `README.md` with setup, seeded pairs, and DevDone gate notes
- [X] T017 Add `.github/workflows/devdone-gate.yml` for the published `devdone@0.1.0` pull request gate
- [X] T018 Run `npm run build` and confirm exit code 0
- [X] T019 Run `npx -y devdone@0.1.0 parse --spec specs/001-fx-watchlist` and confirm exit code 0
- [X] T020 Run quickstart.md validation against Vite preview

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup
- **User Stories (Phase 3+)**: Depend on Foundational; implement in priority order
- **Polish (Phase 7)**: Depends on all user stories

### User Story Dependencies

- **User Story 1 (P1)**: After Foundational
- **User Story 2 (P1)**: After US1 table exists
- **User Story 3 (P2)**: After US1 count exists
- **User Story 4 (P2)**: After US1 list exists

### Parallel Opportunities

- T003 can run with T001/T002 after the ignore patterns are known
- T006 can run with T004/T005

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Setup and Foundational
2. Complete User Story 1
3. Validate heading, five pairs, and count

### Incremental Delivery

1. US1 seeded board
2. US2 group filters
3. US3 search and clear
4. US4 add pair
5. Polish, build, parse, and CI gate

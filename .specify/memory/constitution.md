# DevDone Spec Kit Demo Constitution

## Core Principles

### I. Clean React + Vite + TypeScript
The application MUST be a clean React + Vite + TypeScript client. Source lives
under `src/`, types are explicit, and the production build MUST succeed with
`npm run build`. No extra runtime services are required to render the board.

### II. Accessible Deterministic UI
The UI MUST be accessible and deterministic. Every interactive control MUST
have an unambiguous ARIA role and accessible name. Every assertion target MUST
use unique visible text so Playwright locators never hit duplicate matches.
Seeded data MUST be fixed so the same load always shows the same pairs, rates,
and counts.

### III. Clean Builds
`npm ci` followed by `npm run build` MUST complete with exit code 0. The
lockfile MUST stay free of the DevDone CLI; CI installs `devdone@0.1.0` from
npm in a separate tool directory or with `--no-save`.

### IV. DevDone Spec Kit Gate
Every pull request MUST run the DevDone Spec Kit gate against
`specs/001-fx-watchlist`. The gate uses the published npm package
`devdone@0.1.0`, serves the Vite preview at `http://127.0.0.1:4173`, and
fails the job when verification is not proven.

### V. Spec Kit Traceability
Feature work MUST follow Spec Kit stages: constitution, specify, plan, tasks,
implement, and converge. Acceptance scenarios MUST be concrete and observable
in the browser. Unstructured edge cases that the verifier would mark
`unsupported` MUST be omitted.

## Additional Constraints

- Consume `devdone@0.1.0` from npm only. Do not vendor or check out the
  DevDone source repository.
- Keep user-facing labels unique: `All`, `G10`, `Cross`, `Search pairs`,
  `Clear filters`, `Pair`, `Group`, and `Add pair`.
- Visible count text MUST follow the pattern `Showing N of M pairs`.

## Development Workflow

1. Update the constitution when principles change.
2. Specify the feature in `specs/001-fx-watchlist/spec.md`.
3. Plan, task, implement, and converge against that spec.
4. Open a pull request; the DevDone gate is required before merge.

## Governance

This constitution supersedes informal practice. Amendments require a documented
change to this file, a version bump, and review on a pull request. All PRs
MUST verify constitution compliance, including a clean build and the DevDone
gate.

**Version**: 1.0.0 | **Ratified**: 2026-12-26 | **Last Amended**: 2026-12-26

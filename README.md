# FX Watchlist & Filter Board

Independent GitHub Spec Kit test repository for the published npm package
[`devdone@0.1.0`](https://www.npmjs.com/package/devdone). The app is a
deterministic React + Vite + TypeScript board used by the Spec Kit feature
`specs/001-fx-watchlist`.

## Seeded pairs

| Pair | Group | Bid | Ask | Daily change |
| --- | --- | --- | --- | --- |
| EUR/USD | G10 | 1.0842 | 1.0844 | +0.12% |
| GBP/USD | G10 | 1.2710 | 1.2713 | -0.08% |
| USD/JPY | G10 | 157.20 | 157.23 | +0.21% |
| EUR/GBP | Cross | 0.8531 | 0.8533 | +0.04% |
| AUD/USD | G10 | 0.6620 | 0.6622 | -0.15% |

On first load the board shows `Showing 5 of 5 pairs`.

## Local setup

```bash
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173`.

## Spec parse

```bash
npx -y devdone@0.1.0 parse --spec specs/001-fx-watchlist
npx -y devdone@0.1.0 parse --spec specs/001-fx-watchlist --format spec-kit
```

## Pull request gate

`.github/workflows/devdone-gate.yml` runs on `pull_request`. It installs
`devdone@0.1.0` from npm in a separate tool directory, builds the app, serves
Vite preview on `http://127.0.0.1:4173`, and runs:

```bash
devdone verify --mode gate --spec specs/001-fx-watchlist --pr "$PR_NUMBER" \
  --url http://127.0.0.1:4173 --out .devdone/proof --post \
  --metrics .devdone/metrics.jsonl --json
```

Required repository secret: `DEVDONE_MODEL_API_KEY`.

Optional repository variables: `DEVDONE_MODEL`, `DEVDONE_MODEL_BASE_URL`,
`DEVDONE_MODEL_BUDGET_TOKENS`, `DEVDONE_BUILDER_MODEL`.
When `DEVDONE_MODEL_BUDGET_TOKENS` is unset, the gate uses `128000` so the
full Spec Kit criterion list can finish.

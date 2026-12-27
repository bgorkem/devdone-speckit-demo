# Quickstart: FX Watchlist & Filter Board

## Prerequisites

- Node 22
- npm

## Setup

```bash
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173`.

## Validation

1. Confirm `FX Watchlist` and `Showing 5 of 5 pairs`.
2. Confirm `EUR/USD`, `GBP/USD`, `USD/JPY`, `EUR/GBP`, and `AUD/USD`.
3. Click `G10` and confirm `Showing 4 of 5 pairs`.
4. Click `Cross` and confirm `Showing 1 of 5 pairs` with `EUR/GBP`.
5. Click `All`, type `EUR/USD` in `Search pairs`, confirm `Showing 1 of 5 pairs`.
6. Click `Clear filters` and confirm `Showing 5 of 5 pairs`.
7. Fill `Pair` with `NZD/USD`, set `Group` to `G10`, click `Add pair`, confirm `Showing 6 of 6 pairs`.

## Spec parse

```bash
npx -y devdone@0.1.0 parse --spec specs/001-fx-watchlist
npx -y devdone@0.1.0 parse --spec specs/001-fx-watchlist --format spec-kit
```

Both commands MUST exit 0 with format `spec-kit` and zero `unsupported` criteria.

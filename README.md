# FX Watchlist & Filter Board

Independent GitHub Spec Kit test repository for the published npm package
[`devdone@0.3.0`](https://www.npmjs.com/package/devdone). The app is a
deterministic React + Vite + TypeScript board with two Spec Kit features.

- [001 · Watchlist, filtering and addition](specs/001-fx-watchlist/spec.md)
- [002 · Delete a currency pair](specs/002-delete-from-watchlist/spec.md)

## DevDone in GitHub Actions

In [run #9](https://github.com/bgorkem/devdone-speckit-demo/actions/runs/52195150273), DevDone followed the [deletion spec](specs/002-delete-from-watchlist/spec.md) linked in [PR #2](https://github.com/bgorkem/devdone-speckit-demo/pull/2). It checked the Delete buttons, removed GBP/USD and confirmed that the four remaining pairs stayed in order. **All three checks passed.**

![GitHub Actions summary showing three passing checks, screenshot references, token usage and estimated cost](docs/images/devdone-watchlist-run.png)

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

## Verify the app with DevDone

The [PR workflow](.github/workflows/devdone-gate.yml) installs [DevDone 0.3.0 from npm](https://www.npmjs.com/package/devdone/v/0.3.0) separately from the app. The PR description selects the spec. For example, include this line for the delete feature.

```markdown
Requirements: [Delete a pair](specs/002-delete-from-watchlist/spec.md)
```

CI runs `devdone verify --app-dir dist`. DevDone reads the selected Markdown file from the checkout and gives GPT-5.4 its text and observations of the static build. DevDone explores the board in isolated Chrome. A running preview server is optional.

For a local run, build the app as above, export your OpenAI key as `DEVDONE_MODEL_API_KEY` and run these commands from the repository root. This spends provider credit.

```bash
npm install --prefix .devdone/tool --ignore-scripts devdone@0.3.0
.devdone/tool/node_modules/.bin/playwright install chromium
export DEVDONE_MODEL=gpt-5.4
export DEVDONE_MODEL_INPUT_USD_PER_MILLION=2.50
export DEVDONE_MODEL_CACHED_INPUT_USD_PER_MILLION=0.25
export DEVDONE_MODEL_OUTPUT_USD_PER_MILLION=15
export DEVDONE_EXPLORE_MAX_CENTS=50
export DEVDONE_MODEL_BUDGET_TOKENS=128000
.devdone/tool/node_modules/.bin/devdone verify --spec specs/002-delete-from-watchlist/spec.md --app-dir dist
```

## Pull request checks

Only owner-authored, owner-triggered PRs from this repository targeting main run the gate. Set the Actions secret `DEVDONE_MODEL_API_KEY` for the verification step. The optional variable `DEVDONE_MODEL_BUDGET_TOKENS` defaults to 128000. Estimated spending is limited to 50 cents per run. Check provider billing for actual charges.

Editing the PR description also triggers verification. Open the Actions job summary to check the selected specification, findings and usage. Download the `devdone-evidence` artifact within seven days for report.json and the numbered screenshots. This public demo uses synthetic data. Keep private information out of the app and spec.

The job passes if all reported findings pass. Failed or unclear findings return exit 2. Operational errors return exit 1. Review the evidence for missed requirements before merging.

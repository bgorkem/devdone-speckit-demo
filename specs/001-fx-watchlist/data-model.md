# Data Model: FX Watchlist & Filter Board

## FxPair

| Field | Type | Constraints |
| --- | --- | --- |
| `symbol` | string | Unique; format `AAA/BBB`; visible text equals the symbol |
| `group` | `"G10"` \| `"Cross"` | Required; displayed as `Group G10` or `Group Cross` |
| `bid` | string | Fixed decimal text, displayed as `Bid {bid}` |
| `ask` | string | Fixed decimal text, displayed as `Ask {ask}` |
| `dailyChange` | string | Signed percent text, displayed as `Change {dailyChange}` |

### Seeded pairs

| symbol | group | bid | ask | dailyChange |
| --- | --- | --- | --- | --- |
| EUR/USD | G10 | 1.0842 | 1.0844 | +0.12% |
| GBP/USD | G10 | 1.2710 | 1.2713 | -0.08% |
| USD/JPY | G10 | 157.20 | 157.23 | +0.21% |
| EUR/GBP | Cross | 0.8531 | 0.8533 | +0.04% |
| AUD/USD | G10 | 0.6620 | 0.6622 | -0.15% |

### Added pair defaults

Unknown symbols receive `bid` `1.0000`, `ask` `1.0002`, `dailyChange` `+0.00%`.

## FilterState

| Field | Type | Constraints |
| --- | --- | --- |
| `group` | `"All"` \| `"G10"` \| `"Cross"` | Default `All` |
| `query` | string | Case-insensitive substring match on `symbol` |

Visible count text: `Showing {visible} of {total} pairs`.

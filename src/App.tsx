import { useMemo, useState, type FormEvent } from "react";
import "./App.css";
import { createAddedPair, SEEDED_PAIRS } from "./data/pairs";
import type { FxPair, GroupFilter, PairGroup } from "./types";

const GROUP_FILTERS: GroupFilter[] = ["All", "G10", "Cross"];

function normalizeSymbol(value: string): string {
  return value.trim().toUpperCase();
}

export default function App() {
  const [pairs, setPairs] = useState<FxPair[]>(SEEDED_PAIRS);
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("All");
  const [query, setQuery] = useState("");
  const [pairInput, setPairInput] = useState("");
  const [groupInput, setGroupInput] = useState<PairGroup>("G10");

  const visiblePairs = useMemo(() => {
    const needle = query.trim().toUpperCase();
    return pairs.filter((pair) => {
      const groupOk = groupFilter === "All" || pair.group === groupFilter;
      const queryOk = needle.length === 0 || pair.symbol.includes(needle);
      return groupOk && queryOk;
    });
  }, [groupFilter, pairs, query]);

  function clearFilters() {
    setGroupFilter("All");
    setQuery("");
  }

  /** Remove the selected symbol from the full watchlist, preserving the current filters. */
  function deletePair(symbol: string) {
    setPairs((current) => current.filter((pair) => pair.symbol !== symbol));
  }

  function addPair(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const symbol = normalizeSymbol(pairInput);
    if (!symbol || pairs.some((pair) => pair.symbol === symbol)) {
      return;
    }
    setPairs((current) => [...current, createAddedPair(symbol, groupInput)]);
    setPairInput("");
  }

  return (
    <main className="board">
      <h1>FX Watchlist</h1>
      <p className="count" role="status" aria-label="Watchlist count">
        Showing {visiblePairs.length} of {pairs.length} pairs
      </p>

      <div className="toolbar">
        <div className="filters" role="group" aria-label="Group filters">
          {GROUP_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={groupFilter === filter}
              onClick={() => setGroupFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="search-pairs">Search pairs</label>
          <input
            id="search-pairs"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search pairs"
            autoComplete="off"
          />
        </div>

        <button type="button" onClick={clearFilters}>
          Clear filters
        </button>
      </div>

      <form className="add-form" onSubmit={addPair}>
        <div>
          <label htmlFor="pair-input">Pair</label>
          <input
            id="pair-input"
            type="text"
            value={pairInput}
            onChange={(event) => setPairInput(event.target.value)}
            aria-label="Pair"
            autoComplete="off"
          />
        </div>

        <div>
          <label htmlFor="group-input">Group</label>
          <select
            id="group-input"
            value={groupInput}
            onChange={(event) => setGroupInput(event.target.value as PairGroup)}
            aria-label="Group"
          >
            <option value="G10">G10</option>
            <option value="Cross">Cross</option>
          </select>
        </div>

        <button type="submit">Add pair</button>
      </form>

      <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Pair symbol</th>
            <th>Group tag</th>
            <th>Bid</th>
            <th>Ask</th>
            <th>Daily change</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {visiblePairs.map((pair) => (
            <tr key={pair.symbol}>
              <td aria-label={pair.symbol}>{pair.symbol}</td>
              <td>{`Group ${pair.group}`}</td>
              <td>{`Bid ${pair.bid}`}</td>
              <td>{`Ask ${pair.ask}`}</td>
              <td>{`Change ${pair.dailyChange}`}</td>
              <td>
                <button
                  type="button"
                  aria-label={`Delete ${pair.symbol}`}
                  onClick={() => deletePair(pair.symbol)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </main>
  );
}

import type { FxPair } from "../types";

export const SEEDED_PAIRS: FxPair[] = [
  { symbol: "EUR/USD", group: "G10", bid: "1.0842", ask: "1.0844", dailyChange: "+0.12%" },
  { symbol: "GBP/USD", group: "G10", bid: "1.2710", ask: "1.2713", dailyChange: "-0.08%" },
  { symbol: "USD/JPY", group: "G10", bid: "157.20", ask: "157.23", dailyChange: "+0.21%" },
  { symbol: "EUR/GBP", group: "Cross", bid: "0.8531", ask: "0.8533", dailyChange: "+0.04%" },
  { symbol: "AUD/USD", group: "G10", bid: "0.6620", ask: "0.6622", dailyChange: "-0.15%" },
];

export function createAddedPair(symbol: string, group: FxPair["group"]): FxPair {
  return {
    symbol,
    group,
    bid: "1.0000",
    ask: "1.0002",
    dailyChange: "+0.00%",
  };
}

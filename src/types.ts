export type PairGroup = "G10" | "Cross";
export type GroupFilter = "All" | PairGroup;

export interface FxPair {
  symbol: string;
  group: PairGroup;
  bid: string;
  ask: string;
  dailyChange: string;
}

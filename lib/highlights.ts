// Home-page "Key indicators": one card per area, each with up to 3 highlight figures.
// An item is a tracked figure (latest value + change) or a row from a status board.
// Cards (Option A, Zaw 23 Nov): 3 bullets per area — value + `label` (keep it to ~35 characters), then one small grey line. `short` is kept for compact uses.
import type { CategoryKey } from './types';

export type HighlightDef =
  | { kind: 'figure'; key: string; location?: string; label: string; short: string; upIsBad: boolean; /** counts that restart (e.g. each month): show no % change */ noChange?: boolean }
  | { kind: 'status'; board: 'trade' | 'hotspot'; name: string }
  /** The most recently updated rows of a status board, so new reports show up without editing this file. */
  | { kind: 'latest'; board: 'trade' | 'hotspot'; count: number };

export const HIGHLIGHTS: Record<CategoryKey, HighlightDef[]> = {
  prices: [
    { kind: 'figure', key: 'palm_oil', location: 'Yangon', label: 'Palm oil, Yangon, a viss', short: 'Palm oil, Ygn', upIsBad: true },
    { kind: 'figure', key: 'petrol_local', location: 'Ayeyarwady', label: 'Petrol, Ayeyarwady, a litre', short: 'Petrol, delta', upIsBad: true },
    { kind: 'figure', key: 'fertiliser', location: 'Rakhine', label: 'Fertiliser, Arakan, a sack', short: 'Fertiliser, Arakan', upIsBad: true },
  ],
  trade: [
    { kind: 'latest', board: 'trade', count: 3 },
  ],
  business: [
    // Labels kept to ~35 characters so the Business card stays the same height as the others (Zaw, Dec 2).
    { kind: 'figure', key: 'intl_exits_announced', label: 'Foreign exits announced this month', short: 'Exits announced', upIsBad: true, noChange: true },
    { kind: 'figure', key: 'intl_company_exits', label: 'Foreign firms gone since 2021 (DVB)', short: 'Exits since coup', upIsBad: true },
    { kind: 'figure', key: 'garment_closure_applications', label: 'Garment factories applying to close', short: 'Garment closures', upIsBad: true },
  ],
  money: [
    { kind: 'figure', key: 'mmk_usd_street', label: 'Kyat per US$, street (DVB)', short: 'Street rate $', upIsBad: true },
    { kind: 'figure', key: 'mmk_usd_official', label: 'Kyat per US$, official', short: 'Official rate $', upIsBad: true },
    { kind: 'figure', key: 'mmk_usd_remittance_banks', label: 'Kyat per US$, remittance (official)', short: 'Remittance rate $', upIsBad: false },
  ],
  conflict: [
    // the 3 newest rows of the "Economic pressure points" board, so new conflict news shows up automatically
    { kind: 'latest', board: 'hotspot', count: 3 },
  ],
};

// Home-page "Key indicators": one card per area, each with up to 3 highlight figures.
// An item is a tracked figure (latest value + change) or a row from a status board.
// Cards (Option A, Zaw 23 Nov): 3 bullets per area — value + `label` (keep it to ~35 characters), then one small grey line. `short` is kept for compact uses.
import type { CategoryKey } from './types';

export type HighlightDef =
  | { kind: 'figure'; key: string; location?: string; label: string; short: string; upIsBad: boolean; /** counts that restart (e.g. each month): show no % change */ noChange?: boolean }
  | { kind: 'status'; board: 'trade' | 'hotspot' | 'money'; name: string }
  /** The most recently updated rows of a status board, so new reports show up without editing this file. */
  | { kind: 'latest'; board: 'trade' | 'hotspot' | 'money'; count: number }
  /** The newest sourced figures of a category (one per item, so towns and basket items rotate as new prices come in). */
  | { kind: 'latestFigures'; category: CategoryKey; count: number };

export const HIGHLIGHTS: Record<CategoryKey, HighlightDef[]> = {
  prices: [
    // The 3 newest price readings, one per item (rice, eggs, chicken, oil, fuel…), from any town (Zaw, Dec 11).
    // Older readings, e.g. Yangon palm oil, stay recorded on the Prices and Data pages.
    { kind: 'latestFigures', category: 'prices', count: 3 },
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
    // The 3 newest rows of the "Money and banking" board (bank freezes, Central Bank actions, remittances), so new money news shows up automatically.
    // The kyat rates have their own chart on the home page (Zaw, Dec 11), so they are no longer on this card.
    { kind: 'latest', board: 'money', count: 3 },
  ],
  conflict: [
    // the 3 newest rows of the "Economic pressure points" board, so new conflict news shows up automatically
    { kind: 'latest', board: 'hotspot', count: 3 },
  ],
};

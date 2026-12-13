// EXERCISE: Summary of TypeScript in practice
// Solve the TODOs below. Run with: node 14-typescript-in-practice/summary-of-typescript-in-practice/exercise.ts

type Price = { book: string; odds: number };
type FutureRow = { id: string; team: string; best: Price; prices: Price[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// TODO 1: parsePrice(value: unknown): Price | null
// A Price needs book (string) and odds (number). Anything else -> null.
function parsePrice(value: unknown): Price | null {
  return null; // replace
}

// TODO 2: bestPrice(prices: Price[]): Price | undefined
// The price with the highest odds. Empty array -> undefined.
function bestPrice(prices: Price[]): Price | undefined {
  return undefined; // replace
}

// TODO 3: parseRow(value: unknown): FutureRow | null
// Needs id and team (strings) and at least one valid price (use parsePrice, skip bad ones).
// best = bestPrice(prices). No valid prices -> null.
function parseRow(value: unknown): FutureRow | null {
  return null; // replace
}

console.log(parsePrice({ book: 'A', odds: 600 }), parsePrice({ book: 'A', odds: '600' }));
// Expected output: { book: 'A', odds: 600 } null

console.log(bestPrice([{ book: 'A', odds: 600 }, { book: 'B', odds: 650 }]), bestPrice([]));
// Expected output: { book: 'B', odds: 650 } undefined

const row = parseRow({
  id: 'r1',
  team: 'Oilers',
  prices: [{ book: 'A', odds: 600 }, { book: 'B', odds: 'x' }, { book: 'C', odds: 700 }],
});
console.log(row?.team, row?.best.book, row?.prices.length);
// Expected output: Oilers C 2
console.log(parseRow({ id: 'r2', team: 'Leafs', prices: [] }));
// Expected output: null

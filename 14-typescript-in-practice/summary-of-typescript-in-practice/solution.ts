// SOLUTION: Summary of TypeScript in practice

type Price = { book: string; odds: number };
type FutureRow = { id: string; team: string; best: Price; prices: Price[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// TODO 1
function parsePrice(value: unknown): Price | null {
  if (!isRecord(value)) return null;
  const { book, odds } = value;
  return typeof book === 'string' && typeof odds === 'number' ? { book, odds } : null;
}

// TODO 2
function bestPrice(prices: Price[]): Price | undefined {
  let best: Price | undefined;
  for (const price of prices) {
    if (!best || price.odds > best.odds) {
      best = price;
    }
  }
  return best;
}

// TODO 3
function parseRow(value: unknown): FutureRow | null {
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.team !== 'string') {
    return null;
  }
  const prices: Price[] = [];
  if (Array.isArray(value.prices)) {
    for (const item of value.prices) {
      const price = parsePrice(item);
      if (price) prices.push(price);
    }
  }
  const best = bestPrice(prices);
  return best ? { id: value.id, team: value.team, best, prices } : null;
}

console.log(parsePrice({ book: 'A', odds: 600 }), parsePrice({ book: 'A', odds: '600' }));
// Output: { book: 'A', odds: 600 } null

console.log(bestPrice([{ book: 'A', odds: 600 }, { book: 'B', odds: 650 }]), bestPrice([]));
// Output: { book: 'B', odds: 650 } undefined

const row = parseRow({
  id: 'r1',
  team: 'Oilers',
  prices: [{ book: 'A', odds: 600 }, { book: 'B', odds: 'x' }, { book: 'C', odds: 700 }],
});
console.log(row?.team, row?.best.book, row?.prices.length);
// Output: Oilers C 2
console.log(parseRow({ id: 'r2', team: 'Leafs', prices: [] }));
// Output: null

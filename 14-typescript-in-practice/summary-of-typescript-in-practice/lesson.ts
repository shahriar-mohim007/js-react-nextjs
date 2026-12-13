// Topic: Summary of TypeScript in practice
// Recap, then a small capstone: type an odds-style data model and normalize unknown JSON.

// RECAP
// - ApiResponse<T>: one wrapper type, a different T per endpoint.
// - JSON.parse gives any. Take it as unknown, then validate before trusting it.
// - async functions return Promise<T>; catch (error: unknown) + instanceof Error.
// - Props-like objects: type Props = {...}, optional props get defaults, callbacks are typed.
// - strictNullChecks: find() may give undefined. Use if, ?. and ??, avoid !.
// - import type / export type for types, '.ts' extensions in imports.
// - Read errors from the end of the message; the code (TS2322...) is searchable.
// - Generated types: string | Media relationship, narrow with typeof === 'object'.

// CAPSTONE: THE DATA MODEL (sections -> rows -> best price + prices)
type Price = { book: string; odds: number };
type FutureRow = { id: string; team: string; best: Price; prices: Price[] };
type FutureSection = { title: string; rows: FutureRow[] };

// Small guards that turn unknown into something safe.
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toPrice(value: unknown): Price | null {
  if (!isRecord(value)) return null;
  const { book, odds } = value;
  return typeof book === 'string' && typeof odds === 'number' ? { book, odds } : null;
}

function toRow(value: unknown): FutureRow | null {
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.team !== 'string') {
    return null;
  }
  const prices: Price[] = [];
  if (Array.isArray(value.prices)) {
    for (const item of value.prices) {
      const price = toPrice(item);
      if (price) prices.push(price);
    }
  }
  if (prices.length === 0) return null; // a row needs at least one price
  const best = prices.reduce((top, price) => (price.odds > top.odds ? price : top));
  return { id: value.id, team: value.team, best, prices };
}

// THE TYPED normalize FUNCTION: unknown JSON in, FutureSection[] out
function normalize(input: unknown): FutureSection[] {
  if (!isRecord(input) || !Array.isArray(input.sections)) return [];
  const sections: FutureSection[] = [];
  for (const rawSection of input.sections) {
    if (!isRecord(rawSection) || typeof rawSection.title !== 'string') continue;
    const rows: FutureRow[] = [];
    if (Array.isArray(rawSection.rows)) {
      for (const rawRow of rawSection.rows) {
        const row = toRow(rawRow);
        if (row) rows.push(row);
      }
    }
    sections.push({ title: rawSection.title, rows });
  }
  return sections;
}

const json = `{
  "sections": [
    { "title": "Stanley Cup", "rows": [
      { "id": "r1", "team": "Oilers", "prices": [
        { "book": "A", "odds": 600 }, { "book": "B", "odds": 650 }, { "book": "C", "odds": "bad" } ] },
      { "id": "r2", "team": "Leafs", "prices": [] },
      { "id": "r3", "team": "Bruins", "prices": [{ "book": "A", "odds": 1200 }] }
    ] },
    { "title": "Broken section" , "rows": "none" },
    { "rows": [] }
  ]
}`;

const result = normalize(JSON.parse(json));
console.log(result.length);
// Output: 2
console.log(result[0].title, result[0].rows.length);
// Output: Stanley Cup 2
console.log(result[0].rows[0].team, result[0].rows[0].best, result[0].rows[0].prices.length);
// Output: Oilers { book: 'B', odds: 650 } 2
console.log(result[1]);
// Output: { title: 'Broken section', rows: [] }
console.log(normalize('not an object'));
// Output: []

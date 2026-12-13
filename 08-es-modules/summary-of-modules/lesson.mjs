// Topic: Summary of modules

// RECAP
// export const / function  -> named export, import { a } from './x.mjs'
// export default           -> one per file, import anyName from './x.mjs'
// import { a as b }        -> rename;  import * as ns -> everything in one object
// export { a } from / export * from -> re-export (barrel index.mjs)
// await import('./x.mjs')  -> load later; default is on .default
// .mjs = ES module, .cjs = CommonJS. Always write the path with ./ and extension.

// 1. NAMED + DEFAULT, VIA THE BARREL
import { total, formatPrice } from './index.mjs';
const items = [{ name: 'Pen', price: 1.5 }, { name: 'Book', price: 12.5 }];
console.log(formatPrice(total(items)));
// Output: $14.00

// 2. RENAME
import { currency as symbol } from './index.mjs';
console.log(symbol);
// Output: $

// 3. NAMESPACE
import * as shop from './index.mjs';
console.log(Object.keys(shop));
// Output: [ 'currency', 'formatPrice', 'total' ]

// 4. DYNAMIC
const { default: report } = await import('./report.mjs');
console.log(report(items));
// Output: 2 items

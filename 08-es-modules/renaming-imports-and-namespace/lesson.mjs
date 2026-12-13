// Topic: Renaming imports and namespace imports

// 1. NAME CLASH: money.mjs and dates.mjs both export 'format'
// import { format } from './money.mjs';
// import { format } from './dates.mjs';  // Error: already declared

// 2. RENAME WITH 'as'
import { format as formatMoney } from './money.mjs';
import { format as formatDate } from './dates.mjs';

console.log(formatMoney(5));
console.log(formatDate(new Date('2026-01-15')));
// Output: $5.00
// Output: 2026-01-15

// 3. NAMESPACE IMPORT: grab everything as one object
import * as money from './money.mjs';

console.log(money.parse('42'));
console.log(money.format(3.5));
console.log(money.version);
// Output: 42
// Output: $3.50
// Output: 1.0

// 4. SEE WHAT A MODULE EXPORTS
console.log(Object.keys(money));
// Output: [ 'format', 'parse', 'version' ]

// 5. WHEN TO USE WHICH
// 'as': fix a clash or give a clearer name.
// '* as': many names from one file, and the prefix shows where they come from.

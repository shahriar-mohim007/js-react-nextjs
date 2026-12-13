// SOLUTION: Summary of modules

import { stock, inStock, label as makeLabel } from './exercise-helpers.mjs';
import * as inv from './exercise-helpers.mjs';

// SOLUTION 1: named imports plus a renamed re-exported default
console.log(inStock(stock).map(makeLabel));
// Output: [ 'apple x3', 'plum x5' ]

// SOLUTION 2: namespace import, keys are sorted
console.log(Object.keys(inv));
// Output: [ 'inStock', 'label', 'stock' ]

// SOLUTION 3: dynamic import
const { default: summary } = await import('./summary.mjs');
console.log(summary(inStock(stock)));
// Output: 2 available

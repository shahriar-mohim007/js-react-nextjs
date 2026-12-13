// SOLUTION: Named exports

import { taxRate, withTax, applyDiscount } from './exercise-helpers.mjs';

// SOLUTION 1
console.log(taxRate);
// Output: 0.2

// SOLUTION 2
console.log(withTax(100));
// Output: 120

// SOLUTION 3
console.log(applyDiscount(200, 25));
// Output: 150

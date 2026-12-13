// SOLUTION: Default exports

import sq from './exercise-helpers.mjs';
import square, { label } from './exercise-helpers.mjs';
import power2 from './exercise-helpers.mjs';

// SOLUTION 1: no { } for the default
console.log(sq(4));
// Output: 16

// SOLUTION 2: default first, then named in { }
console.log(`${label}: ${square(5)}`);
// Output: Square: 25

// SOLUTION 3: any name works for a default
console.log(power2(3));
// Output: 9

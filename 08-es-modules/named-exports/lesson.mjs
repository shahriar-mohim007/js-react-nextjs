// Topic: Named exports

// 1. EXPORT SEVERAL THINGS FROM ONE FILE (see math.mjs)
//    export const PI = ...
//    export function add() {...}
//    export { subtract };   <- list style at the bottom

// 2. IMPORT THEM BY NAME, inside { }
// Names must match exactly. Pull in only what you need.
import { PI, add, multiply, subtract } from './math.mjs';

console.log(PI);
console.log(add(2, 3));
console.log(multiply(4, 5));
console.log(subtract(9, 4));
// Output: 3.14159
// Output: 5
// Output: 20
// Output: 5

// 3. THE PATH NEEDS ./ AND THE FILE EXTENSION
// './math.mjs' works. './math' fails in Node.

// 4. IMPORTS ARE READ-ONLY
try {
  PI = 3;
} catch (error) {
  console.log(error.message);
}
// Output: Assignment to constant variable.

// Next.js: import { cn } from '@/utilities/ui'

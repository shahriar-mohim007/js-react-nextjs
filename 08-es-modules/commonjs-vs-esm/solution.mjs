// SOLUTION: CommonJS vs ES Modules

import legacy from './exercise-legacy.cjs';
import { readFileSync } from 'node:fs';

// SOLUTION 1: module.exports becomes the default import
console.log(legacy.multiply(3, 4));
// Output: 12

// SOLUTION 2
console.log(typeof require);
// Output: undefined

// SOLUTION 3: const { readFileSync } = require('node:fs') becomes an import
console.log(typeof readFileSync);
// Output: function

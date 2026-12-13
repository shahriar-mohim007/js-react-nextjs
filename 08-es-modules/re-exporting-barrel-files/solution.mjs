// SOLUTION: Re-exporting and barrel files

import { hammer, saw, hammerWeight } from './tools/index.mjs';
import * as tools from './tools/index.mjs';

// SOLUTION 1: both come from the barrel, not from the single files
console.log(hammer());
console.log(saw());
// Output:
// bang
// zzz

// SOLUTION 2
console.log(hammerWeight);
// Output: 2

// SOLUTION 3: sorted alphabetically
console.log(Object.keys(tools));
// Output: [ 'hammer', 'hammerWeight', 'saw' ]

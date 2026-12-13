// SOLUTION: Why modules

import { appName, shout } from './exercise-helpers.mjs';

// SOLUTION 1: import and print appName
console.log(appName);
// Output: My Shop

// SOLUTION 2: use the imported function
console.log(shout('hi'));
// Output: HI!

// SOLUTION 3: 'secret' is private to the helper module
console.log(typeof secret);
// Output: undefined

// Topic: Default exports

// 1. ONE DEFAULT EXPORT PER FILE (see greeting.mjs)
//    export default function greet(name) {...}

// 2. IMPORT IT WITHOUT { } AND WITH ANY NAME YOU LIKE
import greet from './greeting.mjs';
import sayHi from './greeting.mjs'; // same function, different name

console.log(greet('Sam'));
console.log(sayHi === greet);
// Output: Hello, Sam
// Output: true

// 3. DEFAULT + NAMED TOGETHER: default first, named in { }
import greetAgain, { defaultName } from './greeting.mjs';

console.log(greetAgain(defaultName));
// Output: Hello, friend

// 4. A DEFAULT CAN BE ANY VALUE, NOT JUST A FUNCTION
import settings from './settings.mjs';

console.log(settings.theme);
// Output: dark

// 5. NAMED vs DEFAULT
// Named: many per file, import name must match.
// Default: one per file, import name is your choice.

// Next.js pages use it: export default function Page() {...}

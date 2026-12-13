// Topic: The built-in Math object - random, round, floor, ceil, max, min

// 1. ROUNDING
console.log(Math.round(1.9), Math.floor(1.9), Math.ceil(1.1));
// Output: 2 1 2

// 2. MAX AND MIN
console.log(Math.max(1, 5, 3), Math.min(1, 5, 3));
// Output: 5 1

// 3. RANDOM NUMBERS
// Math.random() gives a decimal from 0 up to (but not including) 1
const r = Math.random();
console.log(r >= 0 && r < 1);
// Output: true

// 4. A RANDOM WHOLE NUMBER FROM 1 TO 10
const n = Math.floor(Math.random() * 10) + 1;
console.log(n >= 1 && n <= 10);
// Output: true

// 5. CONSTANTS
console.log(Math.PI);
// Output: 3.141592653589793

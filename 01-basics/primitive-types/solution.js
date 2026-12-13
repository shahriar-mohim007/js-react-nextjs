// SOLUTION: Primitive Types

// SOLUTION 1: Declare primitives and show types
const message = 'Hello';
const count = 42;
const active = true;
let data; // undefined
const empty = null;

console.log(message, count, active, data, empty);
console.log(typeof message, typeof count, typeof active, typeof data, typeof empty);
// Output: Hello 42 true undefined null
// Output: string number boolean undefined object

// SOLUTION 2: Use typeof operator
const str = 'JavaScript';
const num = 100;
const bool = false;

console.log(typeof str);
console.log(typeof num);
console.log(typeof bool);
// Output: string
// Output: number
// Output: boolean

// SOLUTION 3: typeof null is "object" (JavaScript quirk)
const value = null;
console.log(typeof value);
// Output: object
// This is a famous JavaScript bug that can't be fixed for backward compatibility

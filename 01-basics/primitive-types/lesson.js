// Primitive Types: string, number, boolean, undefined, null

// 1. STRING TYPE
const name = 'Alice';
const greeting = "Hello World";
const multiline = `Line 1
Line 2`;
console.log(name, greeting);
console.log(typeof name);
// Output: Alice Hello World
// Output: string

// 2. NUMBER TYPE
const age = 25;
const price = 19.99;
const negative = -5;
console.log(age, price, negative);
console.log(typeof age);
// Output: 25 19.99 -5
// Output: number

// 3. BOOLEAN TYPE
const isActive = true;
const isAdmin = false;
console.log(isActive, isAdmin);
console.log(typeof isActive);
// Output: true false
// Output: boolean

// 4. UNDEFINED TYPE
let x;
console.log(x);
console.log(typeof x);
// Output: undefined
// Output: undefined

// 5. NULL TYPE
const empty = null;
console.log(empty);
console.log(typeof empty);
// Output: null
// Output: object (quirk in JavaScript!)

// 6. TYPEOF OPERATOR
console.log(typeof 'hello');    // string
console.log(typeof 123);        // number
console.log(typeof true);       // boolean
console.log(typeof undefined);  // undefined
console.log(typeof null);       // object (bug, but stays for compatibility)
// Output: string
// Output: number
// Output: boolean
// Output: undefined
// Output: object

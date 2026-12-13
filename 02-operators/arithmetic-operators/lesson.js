// Topic: Arithmetic Operators - + - * / % ** ++ --

// 1. THE BASIC SIX
const a = 10;
const b = 3;
console.log(a + b, a - b, a * b);
// Output: 13 7 30
console.log(a / b);
// Output: 3.3333333333333335
console.log(a % b); // remainder after dividing
// Output: 1
console.log(a ** b); // exponent: 10 to the power of 3
// Output: 1000

// 2. INCREMENT AND DECREMENT
let count = 5;
count++; // same as count = count + 1
console.log(count);
// Output: 6
count--; // same as count = count - 1
console.log(count);
// Output: 5

// 3. POSTFIX VS PREFIX
let x = 5;
console.log(x++); // returns the old value, then adds 1
// Output: 5
console.log(x);
// Output: 6
console.log(++x); // adds 1 first, then returns
// Output: 7

// 4. + WITH STRINGS JOINS THEM
console.log('Java' + 'Script');
// Output: JavaScript

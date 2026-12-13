// SOLUTION: Dynamic Typing

// SOLUTION 1: Change variable types
let value = 5;
console.log(value, typeof value);
value = 'Five';
console.log(value, typeof value);
value = false;
console.log(value, typeof value);
// Output: 5 number
// Output: Five string
// Output: false boolean

// SOLUTION 2: String length to number operations
let text = 'Hello World';
let length = text.length; // 11 characters
let result = length * 2; // 22
console.log(result, typeof result);
// Output: 22 number

// SOLUTION 3: Type checking before and after
let money = 100;
console.log(typeof money);
money = money + ' dollars'; // '100 dollars'
console.log(typeof money);
// Output: number
// Output: string

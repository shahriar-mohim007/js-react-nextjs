// Topic: Introduction to arrays - an ordered list of values

// 1. CREATING AN ARRAY
const numbers = [5, 4, 3, 2, 1];
console.log(numbers);
// Output: [ 5, 4, 3, 2, 1 ]

// 2. INDEXES START AT 0
console.log(numbers[0], numbers[4]);
// Output: 5 1

// 3. LENGTH = HOW MANY ITEMS
console.log(numbers.length);
// Output: 5

// 4. A CONST ARRAY CAN STILL CHANGE
// const stops you from reassigning the variable, not from changing the items inside
numbers[0] = 10;
numbers.push(0);
console.log(numbers);
// Output: [ 10, 4, 3, 2, 1, 0 ]

// numbers = [1, 2]; // TypeError: Assignment to constant variable.

// Topic: Assignment Operator - =, +=, -=, *=

// 1. BASIC ASSIGNMENT: = stores a value in a variable
let total = 10;
console.log(total);
// Output: 10

// 2. += ADD AND ASSIGN (total = total + 5)
total += 5;
console.log(total);
// Output: 15

// 3. -= AND *= WORK THE SAME WAY
total -= 3; // total = total - 3
console.log(total);
// Output: 12
total *= 2; // total = total * 2
console.log(total);
// Output: 24

// 4. += ALSO JOINS STRINGS
let greeting = 'Hello';
greeting += ' World';
console.log(greeting);
// Output: Hello World

// 5. const CANNOT BE REASSIGNED, SO += NEEDS let
// const fixed = 1;
// fixed += 1; // TypeError: Assignment to constant variable.

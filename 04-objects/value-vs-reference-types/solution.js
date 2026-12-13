// SOLUTION: Value vs Reference Types

// SOLUTION 1
let a = 5;
let b = a;
a = 10;
console.log(a, b);
// Output: 10 5

// SOLUTION 2
const d1 = { age: 3 };
const d2 = d1;
d2.age = 4;
console.log(d1.age);
// Output: 4

// SOLUTION 3 (extra)
console.log({ age: 3 } === { age: 3 });
// Output: false

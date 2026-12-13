// SOLUTION: The Built-in Math Object

// SOLUTION 1
const dice = Math.floor(Math.random() * 6) + 1;
console.log(dice >= 1 && dice <= 6);
// Output: true

// SOLUTION 2
console.log(Math.max(4, 9, 2), Math.min(4, 9, 2));
// Output: 9 2

// SOLUTION 3 (extra)
console.log(Math.round(7.5), Math.floor(7.5), Math.ceil(7.5));
// Output: 8 7 8

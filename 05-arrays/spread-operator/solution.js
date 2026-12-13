// SOLUTION: Spread Operator

const a = [1, 2, 3];
const b = [4, 5];

// SOLUTION 1
console.log([...a, ...b]);
// Output: [ 1, 2, 3, 4, 5 ]

// SOLUTION 2
const copy = [...a, 0];
console.log(a, copy);
// Output: [ 1, 2, 3 ] [ 1, 2, 3, 0 ]

// SOLUTION 3
console.log(Math.max(...[3, 9, 4]));
// Output: 9

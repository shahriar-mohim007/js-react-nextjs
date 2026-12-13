// SOLUTION: Array Destructuring

const letters = ['c', 'd', 'b', 'a'];

// SOLUTION 1
const [firstLetter, , thirdLetter] = letters;
console.log(firstLetter, thirdLetter);
// Output: c b

// SOLUTION 2
let x = 10;
let y = 20;
[x, y] = [y, x];
console.log(x, y);
// Output: 20 10

// SOLUTION 3
const [winner, ...rest] = [5, 4, 3, 2, 1];
console.log(winner, rest);
// Output: 5 [ 4, 3, 2, 1 ]

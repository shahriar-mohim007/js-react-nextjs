// SOLUTION: Removing Elements

const numbers = [1, 2, 3, 4, 5];

// SOLUTION 1
const last = numbers.pop();
console.log(last, numbers);
// Output: 5 [ 1, 2, 3, 4 ]

// SOLUTION 2
const first = numbers.shift();
console.log(first, numbers);
// Output: 1 [ 2, 3, 4 ]

// SOLUTION 3
numbers.splice(1, 1);
console.log(numbers);
// Output: [ 2, 4 ]

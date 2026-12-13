// SOLUTION: Introduction to Arrays

const numbers = [5, 4, 3, 2, 1];

// SOLUTION 1
console.log(numbers[0], numbers[numbers.length - 1]);
// Output: 5 1

// SOLUTION 2
numbers[1] = 40;
console.log(numbers);
// Output: [ 5, 40, 3, 2, 1 ]

// SOLUTION 3
console.log(numbers[10]);
// Output: undefined

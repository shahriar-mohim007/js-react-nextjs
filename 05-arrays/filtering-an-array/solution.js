// SOLUTION: Filtering an Array

const numbers = [1, 2, 3, 4, 5, 6];
const words = ['apple', 'kiwi', 'banana'];

// SOLUTION 1
console.log(numbers.filter(n => n % 2 !== 0));
// Output: [ 1, 3, 5 ]

// SOLUTION 2
console.log(words.filter(word => word.length > 4));
// Output: [ 'apple', 'banana' ]

// SOLUTION 3 (extra)
function except(array, excluded) {
  return array.filter(item => !excluded.includes(item));
}
console.log(except([1, 2, 3, 4], [2, 4]));
// Output: [ 1, 3 ]

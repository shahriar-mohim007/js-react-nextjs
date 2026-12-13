// SOLUTION: Adding Elements

// SOLUTION 1
const numbers = [2, 3, 4];
numbers.push(5);
numbers.unshift(1);
console.log(numbers);
// Output: [ 1, 2, 3, 4, 5 ]

// SOLUTION 2
const letters = ['a', 'd'];
letters.splice(1, 0, 'b', 'c');
console.log(letters);
// Output: [ 'a', 'b', 'c', 'd' ]

// SOLUTION 3 (extra)
function arrayFromRange(min, max) {
  const result = [];
  for (let i = min; i <= max; i++) {
    result.push(i);
  }
  return result;
}
console.log(arrayFromRange(1, 4));
// Output: [ 1, 2, 3, 4 ]

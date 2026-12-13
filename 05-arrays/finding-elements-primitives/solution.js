// SOLUTION: Finding Elements (Primitives)

const letters = ['a', 'b', 'a', 'c'];

// SOLUTION 1
console.log(letters.indexOf('c'), letters.includes('z'));
// Output: 3 false

// SOLUTION 2
console.log(letters.lastIndexOf('a'));
// Output: 2

// SOLUTION 3 (extra)
function countOccurrences(array, searchElement) {
  let count = 0;
  let index = array.indexOf(searchElement);
  while (index !== -1) {
    count++;
    index = array.indexOf(searchElement, index + 1);
  }
  return count;
}
console.log(countOccurrences([1, 2, 1, 1], 1));
// Output: 3

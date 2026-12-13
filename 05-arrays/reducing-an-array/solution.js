// SOLUTION: Reducing an Array

const numbers = [1, 2, 3, 4];
const cart = [{ name: 'Pen', price: 2 }, { name: 'Book', price: 12 }];

// SOLUTION 1
console.log(numbers.reduce((total, n) => total + n, 0));
// Output: 10

// SOLUTION 2
console.log(cart.reduce((total, item) => total + item.price, 0));
// Output: 14

// SOLUTION 3 (extra)
function getMax(array) {
  if (array.length === 0) return undefined;
  return array.reduce((max, n) => (n > max ? n : max));
}
console.log(getMax([3, 9, 4]), getMax([]));
// Output: 9 undefined

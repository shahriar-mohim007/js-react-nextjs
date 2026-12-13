// SOLUTION: Iterating an Array

const numbers = [1, 2, 3, 4];
const characters = ['c', 'd', 'b', 'a'];

// SOLUTION 1
for (const character of characters) {
  console.log(character);
}
// Output:
// c
// d
// b
// a

// SOLUTION 2
characters.forEach((character, index) => {
  console.log(`${index}: ${character}`);
});
// Output:
// 0: c
// 1: d
// 2: b
// 3: a

// SOLUTION 3
let total = 0;
for (const number of numbers) {
  total += number;
}
console.log(total);
// Output: 10

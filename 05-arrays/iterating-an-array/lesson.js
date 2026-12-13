// Topic: Iterating an array - for...of and forEach

const numbers = [5, 4, 3];
const characters = ['c', 'd', 'b', 'a'];

// 1. FOR...OF GIVES EACH VALUE
for (const number of numbers) {
  console.log(number);
}
// Output:
// 5
// 4
// 3

// 2. FOREACH TAKES A CALLBACK (VALUE, THEN INDEX)
characters.forEach((character, index) => {
  console.log(index, character);
});
// Output:
// 0 c
// 1 d
// 2 b
// 3 a

// 3. FOR...OF SUPPORTS BREAK, FOREACH DOES NOT
for (const character of characters) {
  if (character === 'b') break;
  console.log(character);
}
// Output:
// c
// d

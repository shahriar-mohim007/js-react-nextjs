// Topic: Infinite loops: what causes them and how to avoid them

// An infinite loop never stops because its condition never becomes false.
// It freezes your program. In Node, stop it with Ctrl + C.
// The bad versions below are commented out on purpose. Do NOT uncomment them.

// 1. MISSING INCREMENT
// let i = 0;
// while (i < 3) {
//   console.log(i); // i never changes, so i < 3 is always true
// }

// FIXED: change the variable inside the loop
let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}
// Output:
// 0
// 1
// 2

// 2. WRONG DIRECTION
// for (let j = 0; j < 3; j--) { // j goes -1, -2, -3... always < 3
//   console.log(j);
// }

// FIXED: step toward the end condition
for (let j = 0; j < 3; j++) {
  console.log(j);
}
// Output:
// 0
// 1
// 2

// 3. SAFETY NET WITH BREAK
// while (true) loops are only safe when something inside calls break.
let attempts = 0;
while (true) {
  attempts++;
  if (attempts === 3) {
    break;
  }
}
console.log(attempts);
// Output: 3

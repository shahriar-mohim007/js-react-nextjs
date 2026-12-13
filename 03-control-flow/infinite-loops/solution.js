// SOLUTION: Infinite loops

// SOLUTION 1: Add the missing increment
let a = 1;
while (a <= 3) {
  console.log(a);
  a++;
}
// Output:
// 1
// 2
// 3

// SOLUTION 2: Use b-- to move toward the end condition
for (let b = 3; b > 0; b--) {
  console.log(b);
}
// Output:
// 3
// 2
// 1

// SOLUTION 3: Double until at least 100
let value = 1;
while (value < 100) {
  value = value * 2; // value changes every round, so the loop ends
}
console.log(value);
// Output: 128

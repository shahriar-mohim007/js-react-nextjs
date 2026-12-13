// SOLUTION: Break and continue

// SOLUTION 1: Stop after 5
for (let i = 1; i <= 10; i++) {
  console.log(i);
  if (i === 5) {
    break;
  }
}
// Output:
// 1
// 2
// 3
// 4
// 5

// SOLUTION 2: Skip multiples of 3
for (let i = 1; i <= 7; i++) {
  if (i % 3 === 0) {
    continue;
  }
  console.log(i);
}
// Output:
// 1
// 2
// 4
// 5
// 7

// SOLUTION 3: First number greater than 10
const values = [4, 8, 12, 15];
for (const value of values) {
  if (value > 10) {
    console.log(value);
    break;
  }
}
// Output: 12

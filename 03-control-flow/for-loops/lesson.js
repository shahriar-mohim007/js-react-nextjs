// Topic: For loops: repeat code a set number of times

// A for loop has 3 parts: for (start; condition; step)
// - start: runs once before the loop
// - condition: checked before every round, loop stops when false
// - step: runs after every round

// 1. COUNT UP
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
// Output:
// 1
// 2
// 3
// 4
// 5

// 2. COUNT DOWN
for (let i = 3; i >= 1; i--) {
  console.log(i);
}
// Output:
// 3
// 2
// 1

// 3. ODD NUMBERS (step by 2)
for (let i = 1; i <= 9; i += 2) {
  console.log(i);
}
// Output:
// 1
// 3
// 5
// 7
// 9

// 4. LOOP WITH A CHECK INSIDE
for (let i = 1; i <= 4; i++) {
  if (i % 2 === 0) {
    console.log(i + ' is even');
  }
}
// Output:
// 2 is even
// 4 is even

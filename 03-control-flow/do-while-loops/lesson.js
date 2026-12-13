// Topic: Do-while loops: run the block first, then check the condition

// A do-while loop always runs at least once.

// 1. RUNS AT LEAST ONCE
let x = 10;
do {
  console.log('Ran once, x =', x);
  x++;
} while (x < 5); // false right away, but the block already ran
// Output: Ran once, x = 10

// 2. SAME CONDITION WITH WHILE: NEVER RUNS
let y = 10;
while (y < 5) {
  console.log('This never prints');
}
console.log('While skipped the block');
// Output: While skipped the block

// 3. COUNTDOWN
let count = 3;
do {
  console.log(count);
  count--;
} while (count > 0);
// Output:
// 3
// 2
// 1

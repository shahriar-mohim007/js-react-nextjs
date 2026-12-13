// Topic: While loops: repeat while a condition stays true

// A while loop checks the condition first, then runs the block.
// Something inside the loop must change the condition, or it never ends.

// 1. COUNT UP
let i = 1;
while (i <= 3) {
  console.log(i);
  i++;
}
// Output:
// 1
// 2
// 3

// 2. COUNTDOWN
let count = 3;
while (count > 0) {
  console.log(count);
  count--;
}
console.log('Liftoff!');
// Output:
// 3
// 2
// 1
// Liftoff!

// 3. UNKNOWN NUMBER OF ROUNDS
// Halve the number until it is 10 or less.
let n = 100;
while (n > 10) {
  n = n / 2;
  console.log(n);
}
// Output:
// 50
// 25
// 12.5
// 6.25

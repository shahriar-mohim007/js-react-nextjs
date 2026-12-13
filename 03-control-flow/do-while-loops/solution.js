// SOLUTION: Do-while loops

// SOLUTION 1: Runs once even though the condition is false
let n = 5;
do {
  console.log('Ran once');
  n++;
} while (n < 3);
// Output: Ran once

// SOLUTION 2: 1 to 3
let i = 1;
do {
  console.log(i);
  i++;
} while (i <= 3);
// Output:
// 1
// 2
// 3

// SOLUTION 3: Roll until 6
const rolls = [2, 4, 6, 1];
let index = 0;
let roll;
do {
  roll = rolls[index];
  index++;
} while (roll !== 6);
console.log(`Got 6 after ${index} rolls`);
// Output: Got 6 after 3 rolls

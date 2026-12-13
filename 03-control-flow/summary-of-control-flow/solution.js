// SOLUTION: Summary of control flow

// SOLUTION 1: Sum of odd numbers, skipping evens with continue
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let oddSum = 0;
for (const number of numbers) {
  if (number % 2 === 0) {
    continue;
  }
  oddSum += number;
}
console.log(oddSum);
// Output: 25

// SOLUTION 2: First number divisible by 7
const values = [3, 14, 21];
for (const value of values) {
  if (value % 7 === 0) {
    console.log(value);
    break;
  }
}
// Output: 14

// SOLUTION 3: Weekend or weekday
const day = 'Sat';
switch (day) {
  case 'Sat':
  case 'Sun':
    console.log('Weekend');
    break;
  default:
    console.log('Weekday');
}
// Output: Weekend

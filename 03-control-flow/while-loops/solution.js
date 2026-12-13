// SOLUTION: While loops

// SOLUTION 1: 1 to 3
let i = 1;
while (i <= 3) {
  console.log(i);
  i++;
}
// Output:
// 1
// 2
// 3

// SOLUTION 2: Sum of 1 to 5
let total = 0;
let num = 1;
while (num <= 5) {
  total += num;
  num++;
}
console.log(total);
// Output: 15

// SOLUTION 3: Countdown
let count = 3;
while (count > 0) {
  console.log(count);
  count--;
}
console.log('Go!');
// Output:
// 3
// 2
// 1
// Go!

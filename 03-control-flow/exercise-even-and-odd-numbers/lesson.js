// Topic: Exercise: Even and odd numbers: loop with for-of and test with %

// THE TASK
// displayEvenNumbers(array) logs the numbers where number % 2 === 0.
// Then copy it into displayOddNumbers and change the check to !== 0.

// 1. EVEN NUMBERS
function displayEvenNumbers(array) {
  for (const number of array) {
    if (number % 2 === 0) {
      console.log(number);
    }
  }
}
displayEvenNumbers([1, 2, 3, 4, 5, 6]);
// Output:
// 2
// 4
// 6

// 2. ODD NUMBERS (same code, check changed to !== 0)
function displayOddNumbers(array) {
  for (const number of array) {
    if (number % 2 !== 0) {
      console.log(number);
    }
  }
}
displayOddNumbers([1, 2, 3, 4, 5, 6]);
// Output:
// 1
// 3
// 5

// 3. LABEL 0 TO 10 AS EVEN OR ODD
for (let i = 0; i <= 10; i++) {
  console.log(i, i % 2 === 0 ? 'even' : 'odd');
}
// Output:
// 0 even
// 1 odd
// 2 even
// 3 odd
// 4 even
// 5 odd
// 6 even
// 7 odd
// 8 even
// 9 odd
// 10 even

// SOLUTION: Even and odd numbers

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// SOLUTION 1: Even numbers
function displayEvenNumbers(array) {
  for (const number of array) {
    if (number % 2 === 0) {
      console.log(number);
    }
  }
}
displayEvenNumbers(numbers);
// Output:
// 2
// 4
// 6
// 8
// 10

// SOLUTION 2: Odd numbers
function displayOddNumbers(array) {
  for (const number of array) {
    if (number % 2 !== 0) {
      console.log(number);
    }
  }
}
displayOddNumbers(numbers);
// Output:
// 1
// 3
// 5
// 7
// 9

// SOLUTION 3: Label each number
function printEvenOdd(max) {
  for (let i = 0; i <= max; i++) {
    console.log(i, i % 2 === 0 ? 'even' : 'odd');
  }
}
printEvenOdd(3);
// Output:
// 0 even
// 1 odd
// 2 even
// 3 odd

// SOLUTION: FizzBuzz

// SOLUTION 1: fizzBuzz function
function fizzBuzz(number) {
  if (number % 3 === 0 && number % 5 === 0) return 'FizzBuzz';
  if (number % 3 === 0) return 'Fizz';
  if (number % 5 === 0) return 'Buzz';
  return number;
}
console.log(fizzBuzz(3));
console.log(fizzBuzz(5));
console.log(fizzBuzz(15));
console.log(fizzBuzz(7));
// Output:
// Fizz
// Buzz
// FizzBuzz
// 7

// SOLUTION 2: Loop 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log(fizzBuzz(i));
}
// Output:
// 1
// 2
// Fizz
// 4
// Buzz

// SOLUTION 3: Count FizzBuzz from 1 to 100
let count = 0;
for (let i = 1; i <= 100; i++) {
  if (fizzBuzz(i) === 'FizzBuzz') {
    count++;
  }
}
console.log(count);
// Output: 6

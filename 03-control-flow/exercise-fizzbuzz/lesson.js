// Topic: Exercise: FizzBuzz: a common junior-developer screening question

// THE TASK
// fizzBuzz(number) returns:
// - 'FizzBuzz' if divisible by 3 and 5
// - 'Fizz' if divisible by 3 only
// - 'Buzz' if divisible by 5 only
// - otherwise the original number

// KEY IDEA: check the "both" case FIRST.
// 15 is divisible by 3 too, so checking 'Fizz' first would wrongly return 'Fizz'.

// WORKED EXAMPLE
// number % 3 === 0 means "no remainder", so number is divisible by 3.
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

// Each 'return' ends the function, so no 'else' is needed.

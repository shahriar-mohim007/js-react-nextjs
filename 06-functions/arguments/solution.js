// SOLUTION: Arguments

// SOLUTION 1: Sum with 'arguments'
function sum() {
  let total = 0;
  for (const value of arguments) {
    total += value;
  }
  return total;
}
console.log(sum(1, 2, 3, 4));
// Output: 10

// SOLUTION 2: Count the arguments
function countArgs() {
  return arguments.length;
}
console.log(countArgs('a', 'b'));
// Output: 2

// SOLUTION 3: Average
function average() {
  let total = 0;
  for (const value of arguments) {
    total += value;
  }
  return total / arguments.length;
}
console.log(average(2, 4, 6));
// Output: 4

// Topic: The arguments object — variable-length arguments

// 1. 'arguments' HOLDS EVERY VALUE PASSED IN
function showCount() {
  return arguments.length;
}
console.log(showCount('a', 'b', 'c'));
// Output: 3

// 2. VARIABLE-LENGTH SUM
function sum() {
  let total = 0;
  for (const value of arguments) {
    total += value;
  }
  return total;
}
console.log(sum(1, 2, 3, 4));
console.log(sum());
// Output: 10
// Output: 0

// 3. IT LOOKS LIKE AN ARRAY BUT IT IS NOT
function check() {
  return Array.isArray(arguments);
}
console.log(check(1, 2));
// Output: false

// 4. EXTRA ARGUMENTS ARE IGNORED BY NAMED PARAMETERS
function first(a) {
  return a;
}
console.log(first(7, 8, 9));
// Output: 7

// Note: arrow functions have no 'arguments'. Modern code uses rest (...args).

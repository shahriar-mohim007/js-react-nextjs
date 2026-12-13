// Topic: The rest operator (...args) — modern replacement for 'arguments'

// 1. REST COLLECTS EXTRA ARGUMENTS INTO A REAL ARRAY
function sum(...args) {
  return args.reduce((total, value) => total + value, 0);
}
console.log(sum(1, 2, 3, 4));
// Output: 10

// 2. IT IS A TRUE ARRAY
function check(...args) {
  return Array.isArray(args);
}
console.log(check(1, 2));
// Output: true

// 3. NAMED PARAMETERS FIRST, REST LAST
function describe(label, ...values) {
  return `${label}: ${values.join(', ')}`;
}
console.log(describe('nums', 1, 2, 3));
// Output: nums: 1, 2, 3

// 4. REST MUST BE THE LAST PARAMETER
// function bad(...args, last) {}  // SyntaxError
function count(...args) {
  return args.length;
}
console.log(count());
// Output: 0

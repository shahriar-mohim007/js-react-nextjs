// SOLUTION: Hoisting

// SOLUTION 1: Declaration can be called early
console.log(double(4));
function double(n) {
  return n * 2;
}
// Output: 8

// SOLUTION 2: Expression cannot be called early
try {
  triple(3);
} catch (error) {
  console.log(error.name);
}
const triple = function (n) {
  return n * 3;
};
// Output: ReferenceError

// SOLUTION 3: Call after the definition
console.log(triple(3));
// Output: 9

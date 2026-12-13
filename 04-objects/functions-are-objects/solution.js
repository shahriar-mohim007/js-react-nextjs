// SOLUTION: Functions are Objects

function multiply(a, b, c) {
  return a * b * c;
}

// SOLUTION 1
console.log(multiply.name, multiply.length);
// Output: multiply 3

// SOLUTION 2
console.log(multiply.call(null, 2, 3, 4));
console.log(multiply.apply(null, [2, 3, 4]));
// Output:
// 24
// 24

// SOLUTION 3 (extra)
function showName() {
  return this.name;
}
console.log(showName.call({ name: 'Buddy' }));
// Output: Buddy

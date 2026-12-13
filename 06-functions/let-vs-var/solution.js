// SOLUTION: Let vs var

// SOLUTION 1: var escapes the block
function withVar() {
  if (true) {
    var x = 10;
  }
  return x;
}
console.log(withVar());
// Output: 10

// SOLUTION 2: let stays inside the block
function withLet() {
  if (true) {
    let y = 10;
  }
  return typeof y;
}
console.log(withLet());
// Output: undefined

// SOLUTION 3: var in a loop
for (var j = 0; j < 3; j++) {}
console.log(j);
// Output: 3
// Why: 'var' is not block-scoped, so j lives on after the loop.
// The loop adds 1 until the check fails at 3, then stops, leaving j = 3.

// Topic: let vs var — 'var' is function-scoped, 'let' and 'const' are block-scoped
// NOTE: this is the one lesson where 'var' is allowed. Do not use 'var' in real code.

// 1. var IGNORES BLOCKS
function testVar() {
  if (true) {
    var a = 1;
  }
  return a; // still visible outside the if block
}
console.log(testVar());
// Output: 1

// 2. let RESPECTS BLOCKS
function testLet() {
  if (true) {
    let b = 1;
  }
  return typeof b; // not visible outside the block
}
console.log(testLet());
// Output: undefined

// 3. var LEAKS OUT OF LOOPS
for (var i = 0; i < 3; i++) {}
console.log(i);
// Output: 3

// 4. var IS HOISTED AS undefined (let gives an error instead)
console.log(hoisted);
var hoisted = 5;
console.log(hoisted);
// Output: undefined
// Output: 5

// 5. BROWSER ONLY (not run here): a top-level 'var' becomes a property of
// 'window' (window.x). A top-level 'let' or 'const' does not.
// Node has no 'window', and files are modules, so top-level 'var' is not global here.

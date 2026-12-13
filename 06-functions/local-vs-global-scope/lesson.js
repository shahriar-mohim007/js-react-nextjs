// Topic: Local vs global scope — shadowing and block scope

// 1. GLOBAL: declared outside any function, visible everywhere
const message = 'global';
function readGlobal() {
  return message;
}
console.log(readGlobal());
// Output: global

// 2. LOCAL + SHADOWING: the inner name wins inside the function
function shadow() {
  const message = 'local';
  return message;
}
console.log(shadow());
console.log(message);
// Output: local
// Output: global

// 3. BLOCK SCOPE: let/const live only inside the { } they are written in
if (true) {
  const inner = 'inside';
  console.log(inner);
}
try {
  console.log(inner);
} catch (error) {
  console.log(error.name);
}
// Output: inside
// Output: ReferenceError

// 4. LOCAL VARIABLES DIE WHEN THE FUNCTION ENDS
function makeLocal() {
  const secret = 42;
  return secret;
}
console.log(makeLocal());
console.log(typeof secret);
// Output: 42
// Output: undefined

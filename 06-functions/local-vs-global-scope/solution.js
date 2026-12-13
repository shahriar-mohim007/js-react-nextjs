// SOLUTION: Local vs global scope

// SOLUTION 1: Shadowing
const color = 'blue';
function paint() {
  const color = 'red';
  return color;
}
console.log(paint());
console.log(color);
// Output:
// red
// blue

// SOLUTION 2: Block scope
if (true) {
  const temp = 10;
  console.log(temp);
}
try {
  console.log(temp);
} catch (error) {
  console.log(error.name);
}
// Output:
// 10
// ReferenceError

// SOLUTION 3: A function changing a global
let count = 0;
function increment() {
  count++;
}
increment();
increment();
console.log(count);
// Output: 2

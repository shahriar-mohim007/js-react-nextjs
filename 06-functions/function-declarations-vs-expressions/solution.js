// SOLUTION: Function declarations vs function expressions

// SOLUTION 1: Function declaration
function greet(name) {
  return `Hello, ${name}`;
}
console.log(greet('Sam'));
// Output: Hello, Sam

// SOLUTION 2: Function expression
const square = function (n) {
  return n * n;
};
console.log(square(4));
// Output: 16

// SOLUTION 3: Anonymous function in a variable
const shout = function (text) {
  console.log(text.toUpperCase() + '!');
};
shout('hey');
// Output: HEY!

// Topic: Function declarations vs function expressions

// 1. FUNCTION DECLARATION
// Starts with the 'function' keyword and has a name. No semicolon needed.
function walk() {
  console.log('walking');
}
walk();
// Output: walking

// 2. FUNCTION EXPRESSION
// An anonymous function (no name) stored in a variable. Ends with a semicolon.
const run = function () {
  console.log('running');
};
run();
// Output: running

// 3. SAME JOB, DIFFERENT FORM
function add(a, b) {
  return a + b;
}
const multiply = function (a, b) {
  return a * b;
};
console.log(add(2, 3), multiply(2, 3));
// Output: 5 6

// 4. A FUNCTION IS A VALUE, SO YOU CAN COPY IT
const go = run;
go();
// Output: running

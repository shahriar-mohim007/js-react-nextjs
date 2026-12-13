// Topic: Hoisting — why declarations can be called early and expressions cannot

// 1. DECLARATIONS ARE HOISTED
// JavaScript moves function declarations to the top before running the file.
console.log(sayHi());
function sayHi() {
  return 'hi';
}
// Output: hi

// 2. EXPRESSIONS ARE NOT USABLE EARLY
// The const exists, but has no value until its line runs.
try {
  sayBye();
} catch (error) {
  console.log(error.name + ': ' + error.message);
}
const sayBye = function () {
  return 'bye';
};
// Output: ReferenceError: Cannot access 'sayBye' before initialization

// 3. AFTER THE DEFINITION, THE EXPRESSION WORKS
console.log(sayBye());
// Output: bye

// Rule of thumb: define first, call after. It works for both forms.

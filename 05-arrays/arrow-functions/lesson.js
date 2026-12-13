// Topic: Arrow functions - a shorter way to write functions

// 1. FROM FUNCTION TO ARROW
const doubleOld = function (x) {
  return x * 2;
};
const double = x => x * 2; // one parameter: no parentheses needed, return is implicit
console.log(doubleOld(4), double(4));
// Output: 8 8

// 2. TWO OR MORE PARAMETERS NEED PARENTHESES
const add = (a, b) => a + b;
console.log(add(3, 4));
// Output: 7

// 3. WITH CURLY BRACES YOU MUST WRITE RETURN
const square = n => {
  return n * n;
};
console.log(square(5));
// Output: 25

// 4. ARROWS SHINE IN CALLBACKS
const employees = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
console.log(employees.find(e => e.id === 1));
// Output: { id: 1, name: 'Alice' }

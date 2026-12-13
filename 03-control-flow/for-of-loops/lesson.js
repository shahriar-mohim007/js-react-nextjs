// Topic: For-of loops: loop over the values of an array

// 1. EACH VALUE
const numbers = [5, 4, 3, 2, 1];
for (const number of numbers) {
  console.log(number);
}
// Output:
// 5
// 4
// 3
// 2
// 1

// 2. SUM THE VALUES
let sum = 0;
for (const number of numbers) {
  sum += number;
}
console.log(sum);
// Output: 15

// 3. ARRAY OF OBJECTS
const employees = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Ben' },
];
for (const employee of employees) {
  console.log(employee.name);
}
// Output:
// Ana
// Ben

// 4. STRINGS WORK TOO
for (const char of 'abc') {
  console.log(char);
}
// Output:
// a
// b
// c

// Note: for-of does not work on plain objects. Use for-in for those.

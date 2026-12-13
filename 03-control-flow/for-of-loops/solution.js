// SOLUTION: For-of loops

const numbers = [1, 2, 3];

// SOLUTION 1: Print each value
for (const number of numbers) {
  console.log(number);
}
// Output:
// 1
// 2
// 3

// SOLUTION 2: Employee names
const employees = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Ben' },
  { id: 3, name: 'Cara' },
];
for (const employee of employees) {
  console.log(employee.name);
}
// Output:
// Ana
// Ben
// Cara

// SOLUTION 3: Doubled numbers
const doubled = [];
for (const number of numbers) {
  doubled.push(number * 2);
}
console.log(doubled);
// Output: [ 2, 4, 6 ]

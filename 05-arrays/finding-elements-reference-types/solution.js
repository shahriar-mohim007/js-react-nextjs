// SOLUTION: Finding Elements (Reference Types)

const employees = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

// SOLUTION 1
const second = employees.find(function (employee) {
  return employee.id === 2;
});
console.log(second);
// Output: { id: 2, name: 'Bob' }

// SOLUTION 2
const aliceIndex = employees.findIndex(function (employee) {
  return employee.name === 'Alice';
});
console.log(aliceIndex);
// Output: 0

// SOLUTION 3
const missing = employees.find(function (employee) {
  return employee.id === 99;
});
console.log(missing);
// Output: undefined

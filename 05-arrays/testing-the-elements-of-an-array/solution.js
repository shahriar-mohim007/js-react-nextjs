// SOLUTION: Testing the Elements of an Array

const employees = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

// SOLUTION 1
console.log([2, 4, 6].every(n => n % 2 === 0));
// Output: true

// SOLUTION 2
console.log([1, 3, 5].some(n => n % 2 === 0));
// Output: false

// SOLUTION 3
console.log(employees.some(employee => employee.name === 'Bob'));
// Output: true

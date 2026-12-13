// Topic: Finding elements (reference types) - find, findIndex with callbacks

const employees = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

// 1. INCLUDES DOES NOT WORK FOR OBJECTS
// Every object has its own memory address, so a look-alike is a different object
console.log(employees.includes({ id: 1, name: 'Alice' }));
// Output: false

// 2. FIND TAKES A CALLBACK (A PREDICATE) AND RETURNS THE FIRST MATCH
const bob = employees.find(function (employee) {
  return employee.name === 'Bob';
});
console.log(bob);
// Output: { id: 2, name: 'Bob' }

// 3. FINDINDEX RETURNS THE POSITION
const index = employees.findIndex(function (employee) {
  return employee.id === 1;
});
console.log(index);
// Output: 0

// 4. NO MATCH
console.log(employees.find(function (e) { return e.id === 99; }));
// Output: undefined

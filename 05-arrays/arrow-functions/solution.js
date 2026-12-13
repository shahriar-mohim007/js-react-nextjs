// SOLUTION: Arrow Functions

// SOLUTION 1
const triple = n => n * 3;
console.log(triple(4));
// Output: 12

// SOLUTION 2
const add = (a, b) => a + b;
console.log(add(2, 3));
// Output: 5

// SOLUTION 3
const employees = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
const found = employees.find(employee => employee.id === 1);
console.log(found);
// Output: { id: 1, name: 'Alice' }

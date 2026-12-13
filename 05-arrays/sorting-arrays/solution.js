// SOLUTION: Sorting Arrays

const characters = ['c', 'd', 'b', 'a'];
const numbers = [10, 9, 1, 100];
const employees = [
  { id: 1, name: 'Carol' },
  { id: 2, name: 'Alice' },
  { id: 3, name: 'Bob' },
];

// SOLUTION 1
characters.sort();
console.log(characters);
// Output: [ 'a', 'b', 'c', 'd' ]

// SOLUTION 2
numbers.sort((a, b) => b - a);
console.log(numbers);
// Output: [ 100, 10, 9, 1 ]

// SOLUTION 3
employees.sort((a, b) => a.name.localeCompare(b.name));
employees.forEach(employee => console.log(employee.name));
// Output:
// Alice
// Bob
// Carol

// Topic: Filtering an array - filter keeps the items that pass a test

const numbers = [1, 2, 3, 4, 5, 6];

// 1. THE CALLBACK IS A PREDICATE: RETURN TRUE TO KEEP THE ITEM
const evens = numbers.filter(n => n % 2 === 0);
console.log(evens);
// Output: [ 2, 4, 6 ]

// 2. ANY CONDITION WORKS
console.log(numbers.filter(n => n > 3));
// Output: [ 4, 5, 6 ]

// 3. THE ORIGINAL ARRAY IS NOT CHANGED
console.log(numbers.length);
// Output: 6

// 4. FILTERING OBJECTS
const employees = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Carol' },
];
console.log(employees.filter(e => e.id > 1));
// Output: [ { id: 2, name: 'Bob' }, { id: 3, name: 'Carol' } ]

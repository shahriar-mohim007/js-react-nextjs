// Topic: Mapping an array - map turns every item into something new

const numbers = [1, 2, 3, 4, 5, 6];

// 1. MAP RETURNS A NEW ARRAY OF THE SAME LENGTH
console.log([1, 2, 3].map(n => n * 2));
// Output: [ 2, 4, 6 ]

// 2. MAP OBJECTS TO A SINGLE FIELD
const employees = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
console.log(employees.map(e => e.name));
// Output: [ 'Alice', 'Bob' ]

// 3. MAP TO OBJECTS (wrap the object in parentheses)
console.log([1, 2, 3].map(n => ({ value: n })));
// Output: [ { value: 1 }, { value: 2 }, { value: 3 } ]

// 4. CHAINING: filter first, then map
const result = numbers.filter(n => n % 2 === 0).map(n => n * 10);
console.log(result);
// Output: [ 20, 40, 60 ]

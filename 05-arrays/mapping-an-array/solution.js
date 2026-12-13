// SOLUTION: Mapping an Array

const employees = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
const movies = [
  { title: 'Inception', rating: 9 },
  { title: 'Cats', rating: 3 },
  { title: 'Memento', rating: 8 },
];

// SOLUTION 1
console.log([1, 2, 3].map(n => n * n));
// Output: [ 1, 4, 9 ]

// SOLUTION 2
console.log(employees.map(employee => employee.name));
// Output: [ 'Alice', 'Bob' ]

// SOLUTION 3 (extra)
const titles = movies
  .filter(movie => movie.rating >= 8)
  .map(movie => movie.title);
console.log(titles);
// Output: [ 'Inception', 'Memento' ]

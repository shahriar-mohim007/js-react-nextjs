// SOLUTION: Object Destructuring

const dog = { name: 'Buddy', breed: 'Golden Retriever', age: 3, weight: 60 };

// SOLUTION 1
const { name, breed } = dog;
console.log(name, breed);
// Output: Buddy Golden Retriever

// SOLUTION 2
const employee = { id: 2, role: 'Designer' };
const { role, id } = employee;
console.log(id, role);
// Output: 2 Designer

// SOLUTION 3
const { color } = dog;
console.log(color);
// Output: undefined

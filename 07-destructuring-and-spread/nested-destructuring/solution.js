// SOLUTION: Nested Destructuring

// SOLUTION 1
const order = { id: 5, customer: { name: 'Omar', city: 'Oslo' } };
const { customer: { name, city } } = order;
console.log(name, city);
// Output: Omar Oslo

// SOLUTION 2
const response = { data: { user: { id: 9, email: 'lina@x.com' } } };
const { data: { user: { id, email } } } = response;
console.log(id, email);
// Output: 9 lina@x.com

// SOLUTION 3
const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }];
const [, { name: secondName }] = employees;
console.log(secondName);
// Output: Ben

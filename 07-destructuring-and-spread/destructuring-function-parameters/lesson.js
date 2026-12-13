// Topic: Destructuring function parameters - unpack the argument right in the parentheses

// 1. OBJECT PARAMETER WITH A DEFAULT
function greet({ name, age = 1 }) {
  return `${name} is ${age}`;
}
console.log(greet({ name: 'Buddy', age: 3 }));
// Output: Buddy is 3
console.log(greet({ name: 'Rex' }));
// Output: Rex is 1

// 2. FUNCTION THAT RETURNS AN ARRAY, DESTRUCTURED BY THE CALLER
function minMax(list) {
  return [Math.min(...list), Math.max(...list)];
}
const [min, max] = minMax([3, 1, 4]);
console.log(min, max);
// Output: 1 4

// 3. HOW REACT PROPS WORK: A component is a function that gets ONE props object
function Card({ title, price }) {
  return `${title}: $${price}`;
}
const props = { title: 'Mug', price: 5 };
console.log(Card(props));
// Output: Mug: $5

// 4. DEFAULT FOR THE WHOLE PARAMETER (= {}) SO CALLING WITH NO ARGUMENT WORKS
function connect({ host = 'localhost', port = 3000 } = {}) {
  return `${host}:${port}`;
}
console.log(connect());
// Output: localhost:3000
console.log(connect({ port: 8080 }));
// Output: localhost:8080

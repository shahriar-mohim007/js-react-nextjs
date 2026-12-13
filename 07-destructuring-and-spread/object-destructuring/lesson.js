// Topic: Object destructuring - unpack object properties into variables by name

const dog = { name: 'Buddy', breed: 'Golden Retriever', age: 3 };

// 1. BASIC: VARIABLE NAMES MATCH PROPERTY NAMES
const { name, age } = dog;
console.log(name, age);
// Output: Buddy 3

// 2. ORDER DOES NOT MATTER (UNLIKE ARRAYS)
const user = { id: 7, email: 'a@b.com' };
const { email, id } = user;
console.log(id, email);
// Output: 7 a@b.com

// 3. MISSING KEY = undefined (NO ERROR)
const { weight } = dog;
console.log(weight);
// Output: undefined

// 4. API RESPONSE: PICK ONLY WHAT YOU NEED
const response = { status: 200, data: 'ok', time: 12 };
const { status } = response;
console.log(status);
// Output: 200

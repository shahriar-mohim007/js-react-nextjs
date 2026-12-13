// Topic: Nested destructuring - unpack objects and arrays inside other objects

const order = {
  id: 101,
  customer: { name: 'Sara', address: { city: 'Dhaka' } },
};

// 1. OBJECT INSIDE OBJECT
const { customer: { name } } = order;
console.log(name);
// Output: Sara
// Note: only name is created. customer is just the path to it.

// 2. TWO LEVELS DEEP
const { customer: { address: { city } } } = order;
console.log(city);
// Output: Dhaka

// 3. ARRAYS INSIDE OBJECTS, OBJECTS INSIDE ARRAYS
const team = { title: 'Core', members: ['Ana', 'Ben', 'Cy'] };
const { members: [firstMember] } = team;
console.log(firstMember);
// Output: Ana
const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }];
const [{ name: firstName }, { id: secondId }] = employees;
console.log(firstName, secondId);
// Output: Ana 2

// 4. WHEN TO STOP: MORE THAN 2 LEVELS IS HARD TO READ. SPLIT IT UP.
const { customer } = order;
const { address } = customer;
console.log(address.city);
// Output: Dhaka

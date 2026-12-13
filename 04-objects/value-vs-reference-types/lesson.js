// Topic: Value vs reference types - copying primitives vs sharing objects

// 1. PRIMITIVES ARE COPIED BY VALUE
let a = 10;
let b = a; // b gets its own copy
a = 20;
console.log(a, b);
// Output: 20 10

// 2. OBJECTS ARE SHARED BY REFERENCE
const dog = { name: 'Buddy', age: 3 };
const sameDog = dog; // both names point at the same object
dog.age = 4;
console.log(sameDog.age);
// Output: 4

// 3. PASSING TO FUNCTIONS
function addOne(number) {
  number++; // changes only the local copy
}
function birthday(pet) {
  pet.age++; // changes the real object
}
let count = 1;
addOne(count);
birthday(dog);
console.log(count, dog.age);
// Output: 1 5

// 4. COMPARING OBJECTS COMPARES REFERENCES
console.log({ age: 3 } === { age: 3 }, dog === sameDog);
// Output: false true

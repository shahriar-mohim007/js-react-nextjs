// Topic: Summary of objects - one-page recap of Module 4

// 1. LITERAL, FACTORY, CONSTRUCTOR
const dog = { name: 'Buddy', age: 3 }; // literal
function createCircle(radius) {
  return { radius }; // factory: camelCase, returns an object
}
function Dog(name, age) {
  this.name = name; // constructor: PascalCase, use new
  this.age = age;
}
const marley = new Dog('Marley', 3);
console.log(dog.name, createCircle(1).radius, marley.constructor.name);
// Output: Buddy 1 Dog

// 2. DYNAMIC OBJECTS
dog.weightInPounds = 70;
delete dog.age;
console.log(Object.keys(dog).join(', '));
// Output: name, weightInPounds

// 3. VALUE VS REFERENCE, CLONING
const sameDog = dog; // shared
const copy = { ...dog }; // shallow copy
dog.name = 'Rex';
console.log(sameDog.name, copy.name);
// Output: Rex Buddy

// 4. BUILT-INS
console.log(Math.max(1, 5, 3), 'Hello'.toUpperCase());
console.log(`${marley.name} is ${marley.age}`);
console.log(new Date(2024, 0, 15).getFullYear());
// Output:
// 5 HELLO
// Marley is 3
// 2024

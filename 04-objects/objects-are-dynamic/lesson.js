// Topic: Objects are dynamic - add and delete properties after creation

// 1. ADDING PROPERTIES
const dog = { name: 'Buddy' };
dog.age = 3;
dog['breed'] = 'Golden Retriever';
console.log(JSON.stringify(dog));
// Output: {"name":"Buddy","age":3,"breed":"Golden Retriever"}

// 2. ADDING A METHOD
dog.bark = function () {
  console.log('Woof!');
};
dog.bark();
// Output: Woof!

// 3. DELETING PROPERTIES
delete dog.age;
console.log(dog.age);
// Output: undefined

// 4. const STILL ALLOWS CHANGES
// const stops reassigning dog = {...}, not changing what is inside it
dog.weightInPounds = 70;
console.log(dog.weightInPounds);
// Output: 70

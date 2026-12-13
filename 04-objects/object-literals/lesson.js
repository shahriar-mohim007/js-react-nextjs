// Topic: Object literals - an object with properties and a method

// 1. CREATING AN OBJECT LITERAL
// Curly braces group related values as key: value pairs
const dog = {
  name: 'Buddy',
  breed: 'Golden Retriever',
  age: 3,
  weightInPounds: 70,
};
console.log(dog.name, dog.age);
// Output: Buddy 3

// 2. DOT VS BRACKET NOTATION
console.log(dog.breed);
console.log(dog['weightInPounds']);
// Output:
// Golden Retriever
// 70

// 3. ADDING A METHOD
// A function inside an object is called a method
const dogWithBark = {
  name: 'Buddy',
  bark() {
    console.log('Woof!');
  },
};
dogWithBark.bark();
// Output: Woof!

// 4. THE DUPLICATION PROBLEM
// A second dog means copy-pasting the whole object
const anotherDog = {
  name: 'Marley',
  breed: 'Chocolate Lab',
  age: 3,
  weightInPounds: 60,
};
console.log(anotherDog.name, anotherDog.weightInPounds);
// Output: Marley 60
// Next lesson: factory functions fix this.

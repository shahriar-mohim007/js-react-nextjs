// SOLUTION: Object Literals

// SOLUTION 1
const dog = {
  name: 'Buddy',
  breed: 'Golden Retriever',
  age: 3,
  weightInPounds: 70,
};
console.log(dog.name);
// Output: Buddy

// SOLUTION 2
const dogWithBark = {
  name: 'Buddy',
  bark() {
    console.log('Woof!');
  },
};
dogWithBark.bark();
// Output: Woof!

// SOLUTION 3 (extra)
const anotherDog = {
  name: 'Marley',
  breed: 'Chocolate Lab',
  age: 3,
  weightInPounds: 60,
};
console.log(anotherDog['breed']);
// Output: Chocolate Lab

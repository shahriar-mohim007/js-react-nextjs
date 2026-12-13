// SOLUTION: Constructor Functions

// SOLUTION 1
function Circle(radius) {
  this.radius = radius;
}
const circle = new Circle(2);
console.log(circle.radius);
// Output: 2

// SOLUTION 2 and 3 (extra)
function Dog(name, breed, age, weightInPounds) {
  this.name = name;
  this.breed = breed;
  this.age = age;
  this.weightInPounds = weightInPounds;
  this.bark = function () {
    console.log('Woof!');
  };
}
const marley = new Dog('Marley', 'Chocolate Lab', 3, 60);
console.log(marley.name, marley.weightInPounds);
// Output: Marley 60
marley.bark();
// Output: Woof!

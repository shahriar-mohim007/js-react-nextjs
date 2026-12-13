// Topic: Constructor functions - build objects with new and this

// 1. A CIRCLE CONSTRUCTOR
// Rules: PascalCase name, a noun, uses this, called with new
function Circle(radius) {
  this.radius = radius;
  this.draw = function () {
    console.log('draw');
  };
}
const circle = new Circle(1);
console.log(circle.radius);
circle.draw();
// Output:
// 1
// draw

// 2. WHAT new DOES
// - creates an empty object {}
// - sets this to point at that object
// - returns the object for us
// Forgetting new is a common mistake: this would not point at the new object.

// 3. A DOG CONSTRUCTOR
function Dog(name, breed, age, weightInPounds) {
  this.name = name;
  this.breed = breed;
  this.age = age;
  this.weightInPounds = weightInPounds;
}
const dog = new Dog('Buddy', 'Golden Retriever', 3, 70);
const anotherDog = new Dog('Marley', 'Chocolate Lab', 3, 60);
console.log(dog.name, anotherDog.name);
// Output: Buddy Marley

// 4. EACH new MAKES A SEPARATE OBJECT
console.log(dog === anotherDog);
// Output: false

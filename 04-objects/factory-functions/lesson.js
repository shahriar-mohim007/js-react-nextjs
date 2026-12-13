// Topic: Factory functions - a function that builds and returns objects

// 1. THE PROBLEM
// Copy-pasting object literals repeats code. A function can build them for us.

// 2. A DOG FACTORY
function getDog(name, breed, age, weightInPounds) {
  return {
    name,
    breed,
    age,
    weightInPounds,
    bark() {
      console.log('Woof!');
    },
  };
}
const dog = getDog('Buddy', 'Golden Retriever', 3, 70);
const anotherDog = getDog('Marley', 'Chocolate Lab', 3, 60);
console.log(dog.name, anotherDog.name);
// Output: Buddy Marley

// 3. EACH CALL MAKES A NEW OBJECT
anotherDog.bark();
console.log(dog === anotherDog);
// Output:
// Woof!
// false

// 4. CIRCLE FACTORY
// Naming is camelCase and usually starts with create/get
function createCircle(radius) {
  return {
    radius,
    draw() {
      console.log('draw');
    },
  };
}
const circle = createCircle(1);
console.log(circle.radius);
circle.draw();
// Output:
// 1
// draw

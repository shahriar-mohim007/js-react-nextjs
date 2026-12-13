// EXERCISE: The Constructor Property
// Solve the TODOs below. Run with: node 04-objects/the-constructor-property/exercise.js

function Circle(radius) {
  this.radius = radius;
}
const circle = new Circle(1);

// TODO 1: Print whether circle.constructor === Circle.
// Expected output: true

// TODO 2: Print the constructor name of the literal { name: 'Buddy' }.
// Expected output: Object

// TODO 3 (extra): Print the constructor name of the array [1, 2].
// Expected output: Array

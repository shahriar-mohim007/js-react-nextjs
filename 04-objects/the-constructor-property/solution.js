// SOLUTION: The Constructor Property

function Circle(radius) {
  this.radius = radius;
}
const circle = new Circle(1);

// SOLUTION 1
console.log(circle.constructor === Circle);
// Output: true

// SOLUTION 2
console.log({ name: 'Buddy' }.constructor.name);
// Output: Object

// SOLUTION 3 (extra)
console.log([1, 2].constructor.name);
// Output: Array

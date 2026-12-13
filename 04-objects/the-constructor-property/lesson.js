// Topic: The constructor property - which function built this object

// 1. OBJECTS REMEMBER THEIR CONSTRUCTOR
function Circle(radius) {
  this.radius = radius;
}
const circle = new Circle(1);
console.log(circle.constructor === Circle);
console.log(circle.constructor.name);
// Output:
// true
// Circle

// 2. OBJECT LITERALS USE THE BUILT-IN Object
const dog = { name: 'Buddy' };
console.log(dog.constructor === Object);
// Output: true

// 3. OTHER BUILT-IN CONSTRUCTORS
console.log([1, 2].constructor.name);
console.log('hi'.constructor.name);
console.log((5).constructor.name);
console.log(true.constructor.name);
// Output:
// Array
// String
// Number
// Boolean

// 4. new String() MAKES AN OBJECT, NOT A PRIMITIVE
console.log(typeof 'hi', typeof new String('hi'));
// Output: string object

// EXERCISE: Typing objects
// Solve the TODOs below. Run with: node 12-typescript-basics/typing-objects/exercise.ts

// TODO 1: Create 'type Owner' (name: string, city: string) and 'type Dog' (name: string, owner: Owner).
// Annotate 'dog' with Dog and print dog.owner.city
// Expected output:
// Dhaka
const dog = { name: 'Rex', owner: { name: 'Sam', city: 'Dhaka' } };
console.log(dog.name);

// TODO 2: Give 'Course' an optional 'teacher' object ({ name: string }).
// Print the teacher name with ?. and fall back to 'TBA' using ??
// Expected output:
// TBA
type Course = { name: string };
const course: Course = { name: 'JavaScript for beginners' };
console.log(course.name);

// TODO 3: Create 'type Stock' with an index signature (string keys, number values).
// Annotate 'stock', add 'bones' with value 7, then print Object.keys(stock)
// Expected output:
// [ 'treats', 'toys', 'bones' ]
const stock = { treats: 12, toys: 4 };
console.log(stock);

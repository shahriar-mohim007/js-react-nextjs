// EXERCISE: Type aliases
// Solve the TODOs below. Run with: node 12-typescript-basics/type-aliases/exercise.ts

// TODO 1: Create 'type Id = string | number' and annotate 'userId' with it
// Expected output:
// u-42
const userId = 'u-42';
console.log(userId);

// TODO 2: Create 'type Course' with name (string), duration (string), and optional teacher (string).
// Annotate 'course' with it and print `${course.name} is ${course.duration}`
// Expected output:
// JavaScript for beginners is 3 hours
const course = { name: 'JavaScript for beginners', duration: '3 hours' };
console.log(course);

// TODO 3: Create 'type Employee' with readonly id (number) and name (string).
// Make 'employees' an Employee[] and print the names with map
// Expected output:
// [ 'Alice', 'Bob' ]
const employees = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];
console.log(employees);

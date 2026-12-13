// Topic: Type aliases - give a type a name so you can reuse it

// 1. ALIAS FOR A SIMPLE TYPE
type Price = string; // e.g. '$12.50'
const treat: Price = '$12.50';
console.log(treat);
// Output: $12.50

// 2. ALIAS FOR AN OBJECT SHAPE (the 'dog' object from the course)
// '?' = optional field, 'readonly' = cannot be reassigned
type Dog = {
  readonly id: number;
  name: string;
  breed: string;
  age?: number;
};
const dog: Dog = { id: 1, name: 'Rex', breed: 'Labrador' };
console.log(dog);
// Output: { id: 1, name: 'Rex', breed: 'Labrador' }

// 3. TS CHECKS THE SHAPE
// @ts-expect-error 'breed' is required but missing
const marley: Dog = { id: 2, name: 'Marley' };
console.log(marley.name);
// Output: Marley

// @ts-expect-error id is readonly
dog.id = 99;
console.log(dog.id);
// Output: 99
// tsc blocked it, but the line still ran: readonly is erased too.

// 4. OPTIONAL FIELDS MAY BE undefined
console.log(dog.age ?? 'unknown');
// Output: unknown

// 5. REUSE IN ARRAYS, AND interface (almost the same as type for objects)
type Employee = { id: number; name: string };
const employees: Employee[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];
console.log(employees.length);
// Output: 2

interface Course {
  name: string;
  duration: string;
}
const course: Course = { name: 'JavaScript for beginners', duration: '3 hours' };
console.log(`${course.name} is ${course.duration}`);
// Output: JavaScript for beginners is 3 hours

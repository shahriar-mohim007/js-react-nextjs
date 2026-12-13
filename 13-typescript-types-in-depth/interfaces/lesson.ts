// Topic: Interfaces - interface vs type, extends, declaration merging

// 1. INTERFACE AND TYPE DESCRIBE AN OBJECT SHAPE THE SAME WAY
interface DogInterface {
  name: string;
  age: number;
}
type DogType = {
  name: string;
  age: number;
};
const buddy: DogInterface = { name: 'Buddy', age: 3 };
const marley: DogType = { name: 'Marley', age: 3 };
console.log(buddy.name, marley.name);
// Output: Buddy Marley

// 2. EXTENDS - build a bigger shape from a smaller one
interface Animal {
  name: string;
}
interface Dog extends Animal {
  breed: string;
}
const rex: Dog = { name: 'Rex', breed: 'Lab' };
console.log(rex);
// Output: { name: 'Rex', breed: 'Lab' }

// @ts-expect-error missing the required property "breed"
const broken: Dog = { name: 'Oops' };
console.log(broken.name);
// Output: Oops

// 3. DECLARATION MERGING - same interface name twice = one combined shape
// (Declaration merging: TypeScript joins repeated interface declarations.)
interface Course {
  name: string;
}
interface Course {
  duration: string;
}
const course: Course = { name: 'JavaScript for beginners', duration: '3 hours' };
console.log(`${course.name} is ${course.duration}`);
// Output: JavaScript for beginners is 3 hours

// 4. WHICH ONE?
// - `type` can name unions, tuples and more: type Status = 'ok' | 'error'
// - `interface` can only describe objects (and can merge)
// - Next.js + Payload code (and this project) mostly uses `type`
type Status = 'ok' | 'error';
const status: Status = 'ok';
console.log(status);
// Output: ok

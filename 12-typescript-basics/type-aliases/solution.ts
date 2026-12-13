// SOLUTION: Type aliases

// TODO 1
type Id = string | number;
const userId: Id = 'u-42';
console.log(userId);
// Output: u-42

// TODO 2
type Course = {
  name: string;
  duration: string;
  teacher?: string;
};
const course: Course = { name: 'JavaScript for beginners', duration: '3 hours' };
console.log(`${course.name} is ${course.duration}`);
// Output: JavaScript for beginners is 3 hours

// TODO 3
type Employee = {
  readonly id: number;
  name: string;
};
const employees: Employee[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];
console.log(employees.map(e => e.name));
// Output: [ 'Alice', 'Bob' ]

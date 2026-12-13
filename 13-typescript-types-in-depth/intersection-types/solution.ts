// SOLUTION: Intersection Types

type Employee = { id: number; name: string };
type Timestamps = { createdAt: string; updatedAt: string };

// SOLUTION 1
type EmployeeRecord = Employee & Timestamps;
const record: EmployeeRecord = {
  id: 1,
  name: 'Alice',
  createdAt: '2026-01-01',
  updatedAt: '2026-02-01',
};
console.log(record);
// Output:
// {
//   id: 1,
//   name: 'Alice',
//   createdAt: '2026-01-01',
//   updatedAt: '2026-02-01'
// }

// SOLUTION 2
type Course = { name: string };
type Timed = { duration: string };
const course: Course & Timed = { name: 'JavaScript for beginners', duration: '3 hours' };
console.log(`${course.name} - ${course.duration}`);
// Output: JavaScript for beginners - 3 hours

// SOLUTION 3 (extra)
type Bet = { team: string; price: number };
type LiveBet = Bet & { minute: number };
const live: LiveBet = { team: 'Lions', price: 1.9, minute: 55 };
console.log(live);
// Output: { team: 'Lions', price: 1.9, minute: 55 }

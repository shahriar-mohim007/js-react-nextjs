// EXERCISE: Intersection Types
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/intersection-types/exercise.ts

type Employee = { id: number; name: string };
type Timestamps = { createdAt: string; updatedAt: string };

// TODO 1: Create `type EmployeeRecord = Employee & Timestamps`, make a value with
// id 1, name 'Alice', createdAt '2026-01-01', updatedAt '2026-02-01' and print it.
// Expected output (Node wraps long objects over several lines):
// {
//   id: 1,
//   name: 'Alice',
//   createdAt: '2026-01-01',
//   updatedAt: '2026-02-01'
// }

// TODO 2: Create `type Course = { name: string }` and `type Timed = { duration: string }`.
// Make `const course: Course & Timed` for 'JavaScript for beginners' / '3 hours'
// and print `${course.name} - ${course.duration}`.
// Expected output: JavaScript for beginners - 3 hours

// TODO 3 (extra): Create `type Bet = { team: string; price: number }` and
// `type LiveBet = Bet & { minute: number }`. Print a LiveBet for 'Lions', 1.9, minute 55.
// Expected output: { team: 'Lions', price: 1.9, minute: 55 }

const starter: Employee = { id: 0, name: 'Starter' };
console.log(starter.name);

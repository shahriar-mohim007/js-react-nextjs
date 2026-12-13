// EXERCISE: Utility Types
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/utility-types/exercise.ts

type Employee = { id: number; name: string; email: string };

// TODO 1: Create `type EmployeeUpdate = Partial<Employee>` and a value `{ name: 'Alicia' }`.
// Print it.
// Expected output: { name: 'Alicia' }

// TODO 2: Create `type EmployeePreview = Pick<Employee, 'id' | 'name'>` and
// `type NewEmployee = Omit<Employee, 'id'>`. Print a NewEmployee { name: 'Bob', email: 'bob@x.com' }.
// Expected output: { name: 'Bob', email: 'bob@x.com' }

// TODO 3 (extra): Create `const prices: Record<string, number>` with { Lions: 1.9, Bears: 2.1 }
// and print prices.Bears.
// Expected output: 2.1

const starter: Employee = { id: 0, name: 'Starter', email: 's@x.com' };
console.log(starter.name);

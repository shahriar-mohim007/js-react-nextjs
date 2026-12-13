// EXERCISE: Interfaces
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/interfaces/exercise.ts
// Check types with: tsc -p 13-typescript-types-in-depth/tsconfig.json

interface Employee {
  id: number;
  name: string;
}

// TODO 1: Create an interface `Manager` that extends Employee and adds `reports: number`.
// Then create `const boss: Manager = { id: 1, name: 'Alice', reports: 4 }` and print boss.reports
// Expected output: 4

// TODO 2: Declare `interface Bet` with `team: string`, then declare it AGAIN with `price: number`
// (declaration merging). Create a Bet { team: 'Lions', price: 1.9 } and print it.
// Expected output: { team: 'Lions', price: 1.9 }

// TODO 3 (extra): Rewrite Employee as a `type` named EmployeeType and print
// `{ id: 2, name: 'Bob' }` typed with it.
// Expected output: { id: 2, name: 'Bob' }

const starter: Employee = { id: 0, name: 'Starter' };
console.log(starter.name);

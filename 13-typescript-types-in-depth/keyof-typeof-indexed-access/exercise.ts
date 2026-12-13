// EXERCISE: keyof, typeof and Indexed Access
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/keyof-typeof-indexed-access/exercise.ts

type Employee = { id: number; name: string };
const dog = { name: 'Buddy', breed: 'Golden Retriever', age: 3 };

// TODO 1: Create `type EmployeeKey = keyof Employee` and `const k: EmployeeKey = 'name'`.
// Print k.
// Expected output: name

// TODO 2: Create `type DogShape = typeof dog` and `type DogBreed = DogShape['breed']`.
// Make `const breed: DogBreed = 'Lab'` and print it.
// Expected output: Lab

// TODO 3 (extra): Create `const TEAMS = ['Lions', 'Bears', 'Wolves'] as const`
// and `type Team = (typeof TEAMS)[number]`. Make `const t: Team = 'Wolves'` and print t.
// Expected output: Wolves

const starter: Employee = { id: 0, name: 'Starter' };
console.log(starter.name);

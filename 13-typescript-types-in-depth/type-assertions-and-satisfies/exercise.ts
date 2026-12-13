// EXERCISE: Type Assertions and satisfies
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/type-assertions-and-satisfies/exercise.ts

type Dog = { name: string; age: number };
const employees = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];

// TODO 1: Parse '{"name":"Marley","age":3}' with JSON.parse and assert it `as Dog`.
// Print the dog's age.
// Expected output: 3

// TODO 2: Use employees.find(e => e.id === 2) with the non-null assertion `!`
// and print the name.
// Expected output: Bob

// TODO 3 (extra): Create `const odds = { home: 1.9, away: 2.1 } satisfies Record<'home' | 'away', number>`
// and print odds.home.toFixed(2).
// Expected output: 1.90

const starter: Dog = { name: 'Starter', age: 1 };
console.log(starter.name);

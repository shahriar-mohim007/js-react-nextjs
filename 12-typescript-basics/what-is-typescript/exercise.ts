// EXERCISE: What is TypeScript
// Solve the TODOs below. Run with: node 12-typescript-basics/what-is-typescript/exercise.ts
// Check types with: tsc -p 12-typescript-basics/tsconfig.json

// TODO 1: Add a ': string' annotation to dogName
// Expected output:
// Rex
const dogName = 'Rex';
console.log(dogName);

// TODO 2: Add the return type ': number' to double
// Print double(4)
// Expected output:
// 8
function double(n: number) {
  return n * 2;
}
console.log(double(4));

// TODO 3: Declare a boolean 'isGoodBoy' set to true (with a type annotation) and print it
// Expected output:
// true

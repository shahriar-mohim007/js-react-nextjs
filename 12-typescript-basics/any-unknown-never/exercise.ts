// EXERCISE: any, unknown, never
// Solve the TODOs below. Run with: node 12-typescript-basics/any-unknown-never/exercise.ts

// TODO 1: Change the parameter type from 'any' to 'unknown', then fix the body with a typeof check
// so strings are upper-cased and anything else returns 'not text'
// Expected output:
// MARLEY
// not text
function shout(input: any): string {
  return typeof input === 'string' ? input.toUpperCase() : 'not text';
}
console.log(shout('marley'));
console.log(shout(42));

// TODO 2: Write 'fail(message: string): never' that throws new Error(message).
// Call it inside try/catch and print error.message (narrow with instanceof Error)
// Expected output:
// too heavy

// TODO 3: Write 'double(input: unknown): number' returning input * 2 when input is a number, otherwise 0
// Print double(4) and double('4')
// Expected output:
// 8
// 0

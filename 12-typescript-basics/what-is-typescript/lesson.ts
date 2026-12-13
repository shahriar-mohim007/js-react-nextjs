// Topic: What is TypeScript - JavaScript plus types, checked before the code runs

// 1. TYPESCRIPT = JAVASCRIPT + TYPES
// A "type" is a label that says what kind of value is allowed (string, number, ...).
// Every JS file you wrote so far is already valid TS.
const dogName: string = 'Rex';
console.log(dogName);
// Output: Rex

// 2. TYPES EXIST ONLY WHILE YOU WRITE CODE
// Node strips the ': string' parts before running. Nothing of the types is left at runtime.
// Run a file:        node 12-typescript-basics/what-is-typescript/lesson.ts
// Type-check files:  tsc -p 12-typescript-basics/tsconfig.json   (prints nothing when clean)
const dog = { name: 'Rex', age: 3 };
console.log(typeof dog.age);
// Output: number

// 3. TYPESCRIPT CATCHES MISTAKES BEFORE RUNNING
// '@ts-expect-error' tells tsc "the next line is wrong on purpose".
// If the line were NOT an error, tsc would complain, so it proves the error is real.
function double(n: number): number {
  return n * 2;
}
// @ts-expect-error '4' is a string, but double wants a number
console.log(double('4'));
// Output: 8
// The line still ran: types are erased, so JS happily turned '4' into 4.
// The point: tsc warned you BEFORE you ran it.

// 4. WHAT 'strict' MEANS
// strict: true (see tsconfig.json) turns on all the safety checks, e.g.
// - no parameter without a type that TS cannot guess (no implicit any)
// - null and undefined are not allowed where a string or number is expected
const nickname: string = 'Rexy';
// @ts-expect-error strict mode: null is not a string
const owner: string = null;
console.log(nickname, owner);
// Output: Rexy null

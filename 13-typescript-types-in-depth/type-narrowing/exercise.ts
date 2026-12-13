// EXERCISE: Type Narrowing
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/type-narrowing/exercise.ts

type Dog = { name: string; bark: () => string };
type Cat = { name: string; meow: () => string };

// TODO 1: Write `function double(value: string | number)`:
// a string returns the text repeated twice, a number returns value * 2 (use typeof).
// Print double('ab') and double(4)
// Expected output:
// abab
// 8

// TODO 2: Write `function sound(pet: Dog | Cat): string` using the `in` check.
// Print sound({ name: 'Rex', bark: () => 'woof' })
// Expected output: woof

// TODO 3 (extra): Write a type guard `isCat(pet: Dog | Cat): pet is Cat`.
// Filter [{ name: 'Rex', bark: () => 'woof' }, { name: 'Tom', meow: () => 'meow' }] with it
// and print the names.
// Expected output: [ 'Tom' ]

const starter: Dog = { name: 'Starter', bark: () => 'woof' };
console.log(starter.bark());

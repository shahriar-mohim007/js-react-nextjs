// EXERCISE: Reading compiler errors
// Solve the TODOs below. Run with: node 14-typescript-in-practice/reading-compiler-errors/exercise.ts
// Method: add the bad line, run the type-check (tsc -p 14-typescript-in-practice/tsconfig.json),
// read the error CODE in the output, fill it into the answer, then put `// @ts-expect-error`
// above the bad line so the file is clean again.

function triple(n: number): number {
  return n * 3;
}
console.log(triple(2));
// Expected output: 6

type Team = { name: string };
const maybe: Team | undefined = [{ name: 'Leafs' }].find((team) => team.name === 'Leafs');
console.log(maybe?.name);
// Expected output: Leafs

// TODO 1: add the bad line  triple('x');  What code does tsc show? (argument type problem)
const answer1 = 'TS0000'; // replace

// TODO 2: add the bad line  console.log(maybe.name);  What code? ('maybe' is possibly 'undefined')
const answer2 = 'TS0000'; // replace

// TODO 3: add the bad line  console.log(maybe?.city);  What code? (property does not exist)
const answer3 = 'TS0000'; // replace

console.log(answer1, answer2, answer3);
// Expected output: TS2345 TS18048 TS2339

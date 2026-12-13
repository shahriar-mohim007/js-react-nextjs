// Topic: Type annotations and inference - write the type, or let TypeScript work it out

// 1. ANNOTATION: YOU WRITE THE TYPE AFTER A COLON
let dogName: string = 'Rex';
const weight: number = 60;
console.log(`${dogName} weighs ${weight} lb`);
// Output: Rex weighs 60 lb

// 2. INFERENCE: TS GUESSES THE TYPE FROM THE VALUE (inference = automatic type detection)
// No annotation needed when the value makes it obvious.
const course = 'JavaScript for beginners'; // inferred: string
let duration = 3; // inferred: number
duration = 4; // fine, still a number
console.log(course, duration);
// Output: JavaScript for beginners 4

const ratings = [5, 4, 3];
// @ts-expect-error inferred as number[], so a string cannot be added
ratings.push('five');
console.log(ratings.length);
// Output: 4

// 3. const GIVES A LITERAL TYPE, let GIVES THE WIDE TYPE
// A literal type is one exact value, like 'left'.
const direction = 'left'; // type is exactly 'left' (it can never change)
let heading = 'left'; // type is string (it may change to any string)
const a: 'left' = direction; // fine
// @ts-expect-error heading is a string, not exactly 'left'
const b: 'left' = heading;
console.log(a, b);
// Output: left left

// 4. WHEN TO WRITE THE TYPE
// - Function parameters: always (TS cannot guess them).
// - Empty arrays/objects: TS cannot guess what will go in later.
// - Otherwise: let inference do the work.
const names: string[] = [];
names.push('Rex');
console.log(names);
// Output: [ 'Rex' ]

// EXERCISE: Type annotations and inference
// Solve the TODOs below. Run with: node 12-typescript-basics/type-annotations-and-inference/exercise.ts

// TODO 1: Add annotations: breed is a string, age is a number
// Expected output:
// Labrador 3
const breed = 'Labrador';
const age = 3;
console.log(breed, age);

// TODO 2: Push 'friendly' and 'loud' into tags (the array is typed as strings already)
// Expected output:
// [ 'friendly', 'loud' ]
const tags: string[] = [];
console.log(tags);

// TODO 3: Declare a const 'mode' equal to 'fast' with NO annotation (let TS infer the literal type) and print it
// Expected output:
// fast

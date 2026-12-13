// SOLUTION: Type annotations and inference

// TODO 1
const breed: string = 'Labrador';
const age: number = 3;
console.log(breed, age);
// Output: Labrador 3

// TODO 2
const tags: string[] = [];
tags.push('friendly');
tags.push('loud');
console.log(tags);
// Output: [ 'friendly', 'loud' ]

// TODO 3
const mode = 'fast'; // inferred as the literal type 'fast'
console.log(mode);
// Output: fast

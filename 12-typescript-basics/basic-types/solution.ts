// SOLUTION: Basic types

// TODO 1
const dogName: string = 'Marley';
const weightInPounds: number = 60;
const isChocolate: boolean = true;
console.log(dogName, weightInPounds, isChocolate);
// Output: Marley 60 true

// TODO 2
const owner: null = null;
console.log(owner);
// Output: null

// TODO 3
const copy: typeof dogName = 'Rex';
console.log(typeof copy);
// Output: string

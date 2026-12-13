// SOLUTION: Arrays and tuples

// TODO 1
const characters: string[] = ['c', 'd', 'b', 'a'];
console.log(characters.length);
// Output: 4

// TODO 2
const sizes: readonly number[] = [1, 2, 3];
console.log(sizes.reduce((sum, n) => sum + n, 0));
// Output: 6

// TODO 3
const dog: [string, number] = ['Rex', 3];
console.log(dog[1]);
// Output: 3

// Topic: Spread operator - ... unpacks an array into separate items

const a = [1, 2, 3];
const b = [4, 5, 6];

// 1. COMBINE ARRAYS
console.log([...a, ...b]);
// Output: [ 1, 2, 3, 4, 5, 6 ]

// 2. ADD ITEMS WHILE COMBINING
console.log([0, ...a]);
// Output: [ 0, 1, 2, 3 ]

// 3. COPY AN ARRAY (A NEW ARRAY, NOT THE SAME ONE)
const copy = [...a];
copy.push(99);
console.log(a, copy);
// Output: [ 1, 2, 3 ] [ 1, 2, 3, 99 ]

// 4. SPREAD INTO FUNCTION ARGUMENTS
console.log(Math.max(...a));
// Output: 3

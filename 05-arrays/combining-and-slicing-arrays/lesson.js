// Topic: Combining and slicing arrays - concat, slice

const first = [1, 2, 3];
const second = [4, 5, 6];

// 1. CONCAT JOINS ARRAYS INTO A NEW ARRAY
const combined = first.concat(second);
console.log(combined);
// Output: [ 1, 2, 3, 4, 5, 6 ]

// 2. SLICE(START, END) COPIES A PIECE - END IS NOT INCLUDED
console.log(combined.slice(2, 4));
// Output: [ 3, 4 ]

// 3. SLICE WITH ONE ARGUMENT GOES TO THE END
console.log(combined.slice(3));
// Output: [ 4, 5, 6 ]

// 4. SLICE() WITH NO ARGUMENTS COPIES THE WHOLE ARRAY
const copy = combined.slice();
copy.push(7);
console.log(combined.length, copy.length);
// Output: 6 7

// concat and slice never change the original arrays.

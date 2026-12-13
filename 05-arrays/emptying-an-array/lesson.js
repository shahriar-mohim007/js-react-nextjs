// Topic: Emptying an array - three ways, and one catch

// 1. REASSIGN TO A NEW EMPTY ARRAY
// Only works if nobody else points to the old array
let a = [1, 2, 3];
const aliasA = a; // another name for the SAME array
a = [];
console.log(a, aliasA);
// Output: [] [ 1, 2, 3 ]

// 2. SET LENGTH TO 0 (EMPTIES THE ORIGINAL ARRAY)
const b = [1, 2, 3];
const aliasB = b;
b.length = 0;
console.log(b, aliasB);
// Output: [] []

// 3. SPLICE(0) REMOVES EVERYTHING FROM INDEX 0
const c = [1, 2, 3];
const aliasC = c;
c.splice(0);
console.log(c, aliasC);
// Output: [] []

// Rule of thumb: use length = 0 (or splice) when other variables share the array.

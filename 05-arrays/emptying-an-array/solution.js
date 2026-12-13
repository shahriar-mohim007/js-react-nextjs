// SOLUTION: Emptying an Array

// SOLUTION 1
const items = [1, 2, 3];
items.length = 0;
console.log(items);
// Output: []

// SOLUTION 2
const more = [4, 5];
more.splice(0);
console.log(more);
// Output: []

// SOLUTION 3
// original is const, so it cannot be reassigned. And even with let,
// original = [] would only change original; copy would still hold [ 7, 8, 9 ].
const original = [7, 8, 9];
const copy = original;
original.length = 0;
console.log(copy);
// Output: []

// SOLUTION: Combining and Slicing Arrays

const first = ['a', 'b'];
const second = ['c', 'd', 'e'];

// SOLUTION 1
const combined = first.concat(second);
console.log(combined);
// Output: [ 'a', 'b', 'c', 'd', 'e' ]

// SOLUTION 2
console.log(combined.slice(1, 3));
// Output: [ 'b', 'c' ]

// SOLUTION 3
const copy = combined.slice();
copy.push('z');
console.log(combined.length, copy.length);
// Output: 5 6

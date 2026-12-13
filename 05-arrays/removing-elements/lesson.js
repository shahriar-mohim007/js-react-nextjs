// Topic: Removing elements - pop, shift, splice

const numbers = [1, 2, 3, 4, 5];

// 1. POP REMOVES FROM THE END (AND RETURNS IT)
const last = numbers.pop();
console.log(last, numbers);
// Output: 5 [ 1, 2, 3, 4 ]

// 2. SHIFT REMOVES FROM THE START (AND RETURNS IT)
const first = numbers.shift();
console.log(first, numbers);
// Output: 1 [ 2, 3, 4 ]

// 3. SPLICE REMOVES FROM THE MIDDLE
// splice(startIndex, deleteCount) returns the removed items in an array
const removed = numbers.splice(1, 1);
console.log(removed, numbers);
// Output: [ 3 ] [ 2, 4 ]

// Topic: Finding elements (primitives) - indexOf, lastIndexOf, includes

const numbers = [1, 2, 3, 1, 4];

// 1. INDEXOF = FIRST POSITION, OR -1 IF NOT FOUND
console.log(numbers.indexOf(1), numbers.indexOf(9));
// Output: 0 -1

// 2. LASTINDEXOF = LAST POSITION
console.log(numbers.lastIndexOf(1));
// Output: 3

// 3. INCLUDES = TRUE OR FALSE
console.log(numbers.includes(4), numbers.includes(9));
// Output: true false

// 4. START SEARCHING FROM AN INDEX
console.log(numbers.indexOf(1, 1));
// Output: 3

// These work for primitives (numbers, strings, booleans).
// For objects, use find / findIndex (next topic).

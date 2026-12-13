// Topic: Testing the elements of an array - every and some

const numbers = [1, 2, 3];

// 1. EVERY = TRUE ONLY IF ALL ITEMS PASS THE TEST
console.log(numbers.every(n => n > 0));
// Output: true

console.log(numbers.every(n => n > 1));
// Output: false

// 2. SOME = TRUE IF AT LEAST ONE ITEM PASSES
console.log(numbers.some(n => n > 2));
// Output: true

console.log(numbers.some(n => n < 0));
// Output: false

// 3. EMPTY ARRAYS: every is true, some is false
console.log([].every(n => n > 0), [].some(n => n > 0));
// Output: true false

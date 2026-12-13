// Topic: Reducing an array - reduce boils an array down to one value

// 1. SUM: reduce((accumulator, current) => ..., startValue)
const numbers = [1, 2, 3, 4];
const sum = numbers.reduce((total, n) => total + n, 0);
console.log(sum);
// Output: 10

// 2. TOTALS FROM OBJECTS
const items = [{ name: 'Pen', price: 2 }, { name: 'Book', price: 12 }];
const total = items.reduce((sum, item) => sum + item.price, 0);
console.log(total);
// Output: 14

// 3. WITHOUT A START VALUE, THE FIRST ITEM IS THE START
const max = [3, 9, 4].reduce((a, b) => (b > a ? b : a));
console.log(max);
// Output: 9

// Careful: reduce on an EMPTY array with no start value throws a TypeError.
// Passing a start value (like 0) is the safe habit.

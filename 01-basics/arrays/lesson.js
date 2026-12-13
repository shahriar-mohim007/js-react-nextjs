// Arrays: Lists of values

// 1. CREATE AN ARRAY WITH SQUARE BRACKETS
const colors = ['red', 'green', 'blue'];
console.log(colors);
// Output: [ 'red', 'green', 'blue' ]

// 2. ACCESS ELEMENTS BY INDEX (STARTING AT 0)
console.log(colors[0]); // first element
console.log(colors[1]); // second element
console.log(colors[2]); // third element
// Output: red
// Output: green
// Output: blue

// 3. ARRAY LENGTH
console.log(colors.length);
// Output: 3

// 4. MODIFY ARRAY ELEMENTS
colors[0] = 'yellow';
console.log(colors);
// Output: [ 'yellow', 'green', 'blue' ]

// 5. ARRAYS CAN CONTAIN MIXED TYPES
const mixed = [1, 'hello', true, null, { name: 'John' }];
console.log(mixed);
console.log(mixed[1]); // string
console.log(mixed[4]); // object
// Output: [ 1, 'hello', true, null, { name: 'John' } ]
// Output: hello
// Output: { name: 'John' }

// 6. ADD ELEMENTS TO THE END
const numbers = [1, 2, 3];
numbers[3] = 4; // add at index 3
console.log(numbers);
// Output: [ 1, 2, 3, 4 ]

// 7. LOOP THROUGH AN ARRAY
const fruits = ['apple', 'banana', 'orange'];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
// Output: apple
// Output: banana
// Output: orange

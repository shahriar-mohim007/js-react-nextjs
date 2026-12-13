// Topic: For-in loops: loop over the keys of an object (or the indexes of an array)

// 1. OBJECT KEYS
const dog = { name: 'Marley', breed: 'Labrador', age: 3 };
for (const key in dog) {
  console.log(key);
}
// Output:
// name
// breed
// age

// 2. KEYS AND VALUES
// Use bracket notation to read the value: dog[key]
for (const key in dog) {
  console.log(key + ': ' + dog[key]);
}
// Output:
// name: Marley
// breed: Labrador
// age: 3

// 3. ARRAY INDEXES
// For arrays, for-in gives the index, not the value. The index is a string.
const colors = ['red', 'green', 'blue'];
for (const index in colors) {
  console.log(index, colors[index], typeof index);
}
// Output:
// 0 red string
// 1 green string
// 2 blue string

// Tip: to get array values directly, use for-of (next lesson).

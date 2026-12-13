// SOLUTION: Enumerating Properties of an Object

const dog = { name: 'Marley', breed: 'Chocolate Lab', age: 3 };

// SOLUTION 1
for (const key in dog) {
  console.log(key + ': ' + dog[key]);
}
// Output:
// name: Marley
// breed: Chocolate Lab
// age: 3

// SOLUTION 2
console.log(Object.keys(dog).join(', '));
// Output: name, breed, age

// SOLUTION 3 (extra)
console.log('breed' in dog);
// Output: true

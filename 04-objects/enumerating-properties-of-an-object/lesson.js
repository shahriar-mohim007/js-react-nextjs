// Topic: Enumerating properties - for...in, Object.keys, Object.entries, in

const dog = { name: 'Buddy', breed: 'Golden Retriever', age: 3 };

// 1. FOR...IN LOOPS OVER KEYS
for (const key in dog) {
  console.log(key, dog[key]);
}
// Output:
// name Buddy
// breed Golden Retriever
// age 3

// 2. Object.keys GIVES AN ARRAY OF KEYS
console.log(Object.keys(dog).join(', '));
// Output: name, breed, age

// 3. Object.entries GIVES [key, value] PAIRS
for (const [key, value] of Object.entries(dog)) {
  console.log(key + '=' + value);
}
// Output:
// name=Buddy
// breed=Golden Retriever
// age=3

// 4. CHECK IF A KEY EXISTS WITH in
console.log('breed' in dog, 'weightInPounds' in dog);
// Output: true false

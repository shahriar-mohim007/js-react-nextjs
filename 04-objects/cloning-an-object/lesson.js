// Topic: Cloning an object - Object.assign and the spread operator

const dog = { name: 'Buddy', breed: 'Golden Retriever', age: 3 };

// 1. A PLAIN ASSIGNMENT IS NOT A COPY
const notACopy = dog;
notACopy.name = 'Changed';
console.log(dog.name);
// Output: Changed
dog.name = 'Buddy'; // put it back

// 2. Object.assign COPIES PROPERTIES INTO A NEW OBJECT
const copy1 = Object.assign({}, dog);
copy1.name = 'Marley';
console.log(dog.name, copy1.name);
// Output: Buddy Marley

// 3. SPREAD (...) IS THE MODERN WAY
const copy2 = { ...dog, age: 4 }; // later keys override earlier ones
console.log(dog.age, copy2.age);
// Output: 3 4

// 4. BOTH COPIES ARE SHALLOW
// Nested objects are still shared
const owned = { name: 'Buddy', owner: { name: 'Sam' } };
const clone = { ...owned };
clone.owner.name = 'Alex';
console.log(owned.owner.name);
// Output: Alex

// SOLUTION: Cloning an Object

const dog = { name: 'Buddy', breed: 'Golden Retriever', age: 3 };

// SOLUTION 1
const copy1 = Object.assign({}, dog);
copy1.name = 'Marley';
console.log(dog.name, copy1.name);
// Output: Buddy Marley

// SOLUTION 2
const copy2 = { ...dog, age: 4 };
console.log(dog.age, copy2.age);
// Output: 3 4

// SOLUTION 3 (extra)
const owned = { name: 'Buddy', owner: { name: 'Sam' } };
const clone = { ...owned };
clone.owner.name = 'Alex';
console.log(owned.owner.name);
// Output: Alex

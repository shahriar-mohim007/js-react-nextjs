// Topic: Object spread and rest - { ...obj } copies/merges, { id, ...rest } collects the remainder

const a = { x: 1, y: 2 };
const b = { y: 3, z: 4 };

// 1. MERGE OBJECTS: LATER ONE WINS ON CLASHING KEYS
console.log({ ...a, ...b });
// Output: { x: 1, y: 3, z: 4 }

// 2. SWAP THE ORDER, SWAP THE WINNER
console.log({ ...b, ...a });
// Output: { y: 2, z: 4, x: 1 }

// 3. COPY WITH ONE CHANGE (original is untouched)
const user = { id: 1, name: 'Sara', age: 30 };
const updated = { ...user, age: 31 };
console.log(user.age, updated.age);
// Output: 30 31

// 4. THE COPY IS SHALLOW: NESTED OBJECTS ARE STILL SHARED
const post = { title: 'Hi', author: { name: 'Sam' } };
const copy = { ...post };
copy.author.name = 'Alex';
console.log(post.author.name);
// Output: Alex

// 5. REST IN DESTRUCTURING: TAKE id, KEEP THE REST
const { id, ...rest } = user;
console.log(id, rest);
// Output: 1 { name: 'Sara', age: 30 }

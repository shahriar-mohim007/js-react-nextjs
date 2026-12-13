// SOLUTION: Objects are Dynamic

const dog = { name: 'Buddy' };

// SOLUTION 1
dog.age = 3;
console.log(dog.age);
// Output: 3

// SOLUTION 2
dog.weightInPounds = 70;
delete dog.age;
console.log(JSON.stringify(dog));
// Output: {"name":"Buddy","weightInPounds":70}

// SOLUTION 3 (extra)
console.log('age' in dog);
// Output: false

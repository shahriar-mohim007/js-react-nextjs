// SOLUTION: Template Literals

const dog = { name: 'Marley', age: 3, weightInPounds: 60 };

// SOLUTION 1
console.log(`${dog.name} is ${dog.age} years old`);
// Output: Marley is 3 years old

// SOLUTION 2
console.log(`Twice the weight: ${dog.weightInPounds * 2}`);
// Output: Twice the weight: 120

// SOLUTION 3 (extra)
console.log(`Name: ${dog.name}
Age: ${dog.age}`);
// Output:
// Name: Marley
// Age: 3

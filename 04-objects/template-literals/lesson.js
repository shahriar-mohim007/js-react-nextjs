// Topic: Template literals - backticks, ${} and multi-line strings

const dog = { name: 'Buddy', age: 3, weightInPounds: 70 };

// 1. OLD WAY: CONCATENATION
console.log(dog.name + ' is ' + dog.age + ' years old');
// Output: Buddy is 3 years old

// 2. TEMPLATE LITERAL: BACKTICKS AND ${}
console.log(`${dog.name} is ${dog.age} years old`);
// Output: Buddy is 3 years old

// 3. ANY EXPRESSION WORKS INSIDE ${}
console.log(`In 2 years: ${dog.age + 2}`);
console.log(`${dog.name} weighs ${dog.weightInPounds * 2} pounds twice over`);
// Output:
// In 2 years: 5
// Buddy weighs 140 pounds twice over

// 4. MULTI-LINE STRINGS
const card = `Name: ${dog.name}
Age: ${dog.age}`;
console.log(card);
// Output:
// Name: Buddy
// Age: 3

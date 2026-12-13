// Topic: The Ternary Operator - condition ? valueIfTrue : valueIfFalse

// 1. IF/ELSE VERSION
const age = 20;
let message;
if (age >= 18) {
  message = 'Adult';
} else {
  message = 'Minor';
}
console.log(message);
// Output: Adult

// 2. SAME THING WITH A TERNARY
const message2 = age >= 18 ? 'Adult' : 'Minor';
console.log(message2);
// Output: Adult

// 3. WITH THE DOG
const dog = { name: 'Marley', age: 3, weight: 60 };
console.log(dog.weight > 50 ? 'big dog' : 'small dog');
// Output: big dog

// 4. CHAINED (keep it short, or use if/else)
const hour = 15;
const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
console.log(greeting);
// Output: Good afternoon

// Constants: Using const for values that don't change

// 1. DECLARING A CONSTANT WITH CONST
const PI = 3.14159;
console.log(PI);
// Output: 3.14159

// 2. CONST VS LET: TRY TO REASSIGN
let favoriteColor = 'blue';
favoriteColor = 'green'; // ✅ This works with let
console.log(favoriteColor);
// Output: green

const favoriteFruit = 'apple';
// favoriteFruit = 'banana'; // ❌ ERROR! Cannot reassign const
// Uncomment the line above and run it to see: TypeError: Assignment to constant variable.

// 3. CONST MUST BE ASSIGNED WHEN DECLARED
// const birthYear; // ❌ ERROR! Must initialize
const birthYear = 1995; // ✅ Must assign immediately
console.log(birthYear);
// Output: 1995

// 4. NAMING CONVENTION: CONSTANTS IN UPPERCASE
const MAX_USERS = 100;
const MIN_PASSWORD_LENGTH = 8;
const SITE_NAME = 'My App';
console.log(MAX_USERS, MIN_PASSWORD_LENGTH, SITE_NAME);
// Output: 100 8 My App

// 5. CONST OBJECTS CAN STILL BE MODIFIED
const person = { name: 'Alice', age: 25 };
console.log(person);
person.age = 26; // ✅ Can modify properties
console.log(person);
// Output: { name: 'Alice', age: 25 }
// Output: { name: 'Alice', age: 26 }

// 6. WHEN TO USE WHAT
// - Use const by default (values that don't change)
// - Use let only if you need to reassign
// - Avoid var (old, confusing)
const STATUS = 'active'; // Won't change
let counter = 0;
counter = counter + 1; // Will change
console.log(STATUS, counter);
// Output: active 1

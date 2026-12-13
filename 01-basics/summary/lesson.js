// SUMMARY: JavaScript Basics - Everything You Learned

console.log('=== VARIABLES & CONSTANTS ===');
let name = 'Alice';
const age = 25;
name = 'Bob'; // ✅ Can change
// age = 26; // ❌ Error - cannot change const
console.log('Variables:', name, age);

console.log('\n=== PRIMITIVE TYPES ===');
const str = 'Hello';      // string
const num = 42;           // number
const bool = true;        // boolean
const undef = undefined;  // undefined
const nothing = null;     // null
console.log('Types:', typeof str, typeof num, typeof bool, typeof undef, typeof nothing);

console.log('\n=== DYNAMIC TYPING ===');
let value = 5;            // number
console.log('Start:', value, typeof value);
value = '5';              // string
console.log('Changed:', value, typeof value);
value = true;             // boolean
console.log('Changed again:', value, typeof value);

console.log('\n=== OBJECTS ===');
const person = {
  name: 'Alice',
  age: 25,
  city: 'NYC',
  greet: function() {
    return 'Hi, I\'m ' + this.name;
  }
};
console.log(person);
console.log(person.name);           // dot notation
console.log(person['age']);         // bracket notation
console.log(person.greet());        // method

console.log('\n=== ARRAYS ===');
const colors = ['red', 'green', 'blue'];
console.log('Array:', colors);
console.log('First:', colors[0]);
console.log('Length:', colors.length);
colors[1] = 'yellow';
console.log('Updated:', colors);

console.log('\n=== FUNCTIONS ===');
// Task function (performs action)
function printHeader(title) {
  console.log('--- ' + title + ' ---');
}

// Value function (returns result)
function add(a, b) {
  return a + b;
}

// Function with default
function greet(name = 'Guest') {
  return 'Hello, ' + name;
}

printHeader('Function Results');
console.log('Sum:', add(10, 5));
console.log(greet());
console.log(greet('Alice'));

console.log('\n=== BEST PRACTICES ===');
console.log('1. Use const by default, let when reassigning');
console.log('2. Use === not ==');
console.log('3. Use camelCase for variable names');
console.log('4. Separate task functions from value functions');
console.log('5. Use meaningful variable names');

// Functions: Reusable blocks of code

// 1. DECLARE A SIMPLE FUNCTION
function greet(name) {
  console.log('Hello, ' + name + '!');
}
greet('Alice');
greet('Bob');
// Output: Hello, Alice!
// Output: Hello, Bob!

// 2. FUNCTION WITH RETURN VALUE
function add(a, b) {
  return a + b;
}
const sum = add(5, 3);
console.log(sum);
// Output: 8

// 3. FUNCTION WITH MULTIPLE PARAMETERS
function describe(name, age, city) {
  return name + ' is ' + age + ' years old and lives in ' + city;
}
console.log(describe('Alice', 25, 'New York'));
// Output: Alice is 25 years old and lives in New York

// 4. FUNCTION WITHOUT RETURN (RETURNS UNDEFINED)
function printMessage(msg) {
  console.log('Message: ' + msg);
  // no return statement
}
const result = printMessage('Hello');
console.log(result); // undefined
// Output: Message: Hello
// Output: undefined

// 5. FUNCTION WITH DEFAULT PARAMETERS
function greetWithDefault(name = 'Guest') {
  console.log('Hello, ' + name);
}
greetWithDefault(); // uses default
greetWithDefault('Charlie'); // uses provided value
// Output: Hello, Guest
// Output: Hello, Charlie

// 6. CALL A FUNCTION MULTIPLE TIMES
function square(num) {
  return num * num;
}
console.log(square(2));
console.log(square(5));
console.log(square(10));
// Output: 4
// Output: 25
// Output: 100

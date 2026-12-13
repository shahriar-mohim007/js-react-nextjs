// Dynamic Typing: A variable can change types

// 1. SAME VARIABLE, DIFFERENT TYPES
let x = 'Hello'; // string
console.log(x, typeof x);
x = 42; // now it's a number
console.log(x, typeof x);
x = true; // now it's a boolean
console.log(x, typeof x);
// Output: Hello string
// Output: 42 number
// Output: true boolean

// 2. WHY IS THIS USEFUL?
let value = 10;
console.log('Starting value:', value, typeof value);

value = 'Age: ' + value; // convert to string
console.log('As string:', value, typeof value);

value = value.length; // count characters
console.log('Character count:', value, typeof value);
// Output: Starting value: 10 number
// Output: As string: Age: 10 string
// Output: Character count: 7 number

// 3. CHECKING TYPES BEFORE USING
let data = '123';
console.log(typeof data);
if (typeof data === 'string') {
  console.log('It\'s a string:', data);
}

data = parseInt(data); // convert to number
console.log(typeof data);
if (typeof data === 'number') {
  console.log('Now it\'s a number:', data);
}
// Output: string
// Output: It's a string: 123
// Output: number
// Output: Now it's a number: 123

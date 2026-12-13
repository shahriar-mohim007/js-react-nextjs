// Variables: Declaring, assigning, and using variables

// 1. DECLARING A VARIABLE WITH LET
let name;
name = 'Alice';
console.log(name);
// Output: Alice

// 2. DECLARING AND ASSIGNING IN ONE LINE
let age = 25;
console.log(age);
// Output: 25

// 3. CHANGING A VARIABLE'S VALUE (REASSIGNMENT)
let score = 100;
console.log(score);
score = 85; // reassign a new value
console.log(score);
// Output: 100
// Output: 85

// 4. DECLARING MULTIPLE VARIABLES
let firstName = 'Bob', lastName = 'Smith', year = 2024;
console.log(firstName, lastName, year);
// Output: Bob Smith 2024

// 5. NAMING RULES
// - Names are case-sensitive: name !== Name
// - Use camelCase (firstName, not first_name)
// - Start with a letter, _, or $ (not a number)
// - Can contain letters, numbers, _, $
let firstName2 = 'Charlie';
let _private = 'hidden';
let $variable = 'dollar sign ok';
console.log(firstName2, _private, $variable);
// Output: Charlie hidden dollar sign ok

// 6. UNDEFINED VS NULL
let x; // declared but not assigned = undefined
console.log(x);
// Output: undefined

let y = null; // explicitly set to null
console.log(y);
// Output: null

console.log(typeof x, typeof y);
// Output: undefined object

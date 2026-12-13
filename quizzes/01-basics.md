# Module 1 Quiz: Basics

## Variables

**Q1.** What does this print?
```js
let score = 100;
score = 85;
console.log(score);
```
- a) 100
- b) 85
- c) Error

<details><summary>Answer</summary>b — `let` allows reassignment, so the latest value wins.</details>

**Q2.** Which variable name is NOT valid?
- a) `_private`
- b) `$variable`
- c) `1stPlace`

<details><summary>Answer</summary>c — names cannot start with a number.</details>

**Q3.** What does this print?
```js
let x;
console.log(x, typeof x);
```
- a) `null object`
- b) `undefined undefined`
- c) `undefined object`

<details><summary>Answer</summary>b — a declared but unassigned variable is `undefined`.</details>

## Constants

**Q1.** What happens when this runs?
```js
const fruit = 'apple';
fruit = 'banana';
```
- a) fruit becomes 'banana'
- b) TypeError: Assignment to constant variable.
- c) Nothing, the line is ignored

<details><summary>Answer</summary>b — a `const` binding cannot be reassigned.</details>

**Q2.** Which line is correct?
- a) `const birthYear;`
- b) `const birthYear = 1995;`
- c) `const birthYear; birthYear = 1995;`

<details><summary>Answer</summary>b — a `const` must be given a value when declared.</details>

**Q3.** What does this print?
```js
const person = { age: 25 };
person.age = 26;
console.log(person.age);
```
- a) 25
- b) 26
- c) TypeError

<details><summary>Answer</summary>b — `const` blocks reassigning the variable, not changing the object's properties.</details>

## Primitive Types

**Q1.** What does `typeof null` return?
- a) "null"
- b) "object"
- c) "undefined"

<details><summary>Answer</summary>b — a long-standing JS quirk kept for compatibility.</details>

**Q2.** Which of these is NOT a primitive type covered in this lesson?
- a) boolean
- b) undefined
- c) array

<details><summary>Answer</summary>c — arrays are objects, not primitives.</details>

**Q3.** What does this print?
```js
console.log(typeof 19.99, typeof "19.99");
```
- a) `number string`
- b) `string string`
- c) `number number`

<details><summary>Answer</summary>a — quotes make it a string; without them it is a number.</details>

## Dynamic Typing

**Q1.** What does this print?
```js
let x = 'Hello';
x = 42;
console.log(typeof x);
```
- a) string
- b) number
- c) Error

<details><summary>Answer</summary>b — a variable can hold a different type after reassignment.</details>

**Q2.** What does this print?
```js
let data = '123';
data = parseInt(data);
console.log(typeof data);
```
- a) number
- b) string
- c) undefined

<details><summary>Answer</summary>a — `parseInt` converts the string to a number.</details>

**Q3.** What is the bug?
```js
let value = 10;
value = value.length;
console.log(value);
```
- a) `value` should be `const`
- b) numbers have no `length`, so it prints `undefined`
- c) `length` must be called like `length()`

<details><summary>Answer</summary>b — `.length` belongs to strings and arrays, not numbers.</details>

## Objects

**Q1.** What does this print?
```js
const person = { name: 'Alice', age: 25 };
console.log(person['name']);
```
- a) Alice
- b) undefined
- c) name

<details><summary>Answer</summary>a — bracket notation reads the property named 'name'.</details>

**Q2.** Which access works when the key is stored in a variable?
```js
const key = 'name';
```
- a) `person.key`
- b) `person[key]`
- c) `person.[key]`

<details><summary>Answer</summary>b — brackets evaluate the variable; dot notation looks for a property literally called "key".</details>

**Q3.** What does this print?
```js
const dog = { name: 'Buddy', bark: function() { console.log(this.name + ' says: Woof!'); } };
dog.bark();
```
- a) Buddy says: Woof!
- b) undefined says: Woof!
- c) Error

<details><summary>Answer</summary>a — `this` refers to the object the method was called on.</details>

## Arrays

**Q1.** What does this print?
```js
const colors = ['red', 'green', 'blue'];
console.log(colors[1]);
```
- a) red
- b) green
- c) blue

<details><summary>Answer</summary>b — indexes start at 0.</details>

**Q2.** What does this print?
```js
const colors = ['red', 'green', 'blue'];
console.log(colors.length);
```
- a) 2
- b) 3
- c) 4

<details><summary>Answer</summary>b — `length` is the number of elements.</details>

**Q3.** Spot the bug: why does this loop print `undefined` at the end?
```js
const fruits = ['apple', 'banana', 'orange'];
for (let i = 0; i <= fruits.length; i++) {
  console.log(fruits[i]);
}
```
- a) `<=` goes one index past the last element
- b) `fruits` should be `let`
- c) `length` is 4

<details><summary>Answer</summary>a — the last valid index is `length - 1`, so use `<`.</details>

## Functions

**Q1.** What does this print?
```js
function add(a, b) {
  return a + b;
}
console.log(add(5, 3));
```
- a) 53
- b) 8
- c) undefined

<details><summary>Answer</summary>b — the function returns the sum of two numbers.</details>

**Q2.** What does this print?
```js
function printMessage(msg) {
  console.log('Message: ' + msg);
}
const result = printMessage('Hello');
console.log(result);
```
- a) Message: Hello, then Hello
- b) Message: Hello, then undefined
- c) Message: Hello, then null

<details><summary>Answer</summary>b — a function with no `return` gives back `undefined`.</details>

**Q3.** What does this print?
```js
function greet(name = 'Guest') {
  console.log('Hello, ' + name);
}
greet();
```
- a) Hello, Guest
- b) Hello, undefined
- c) Error

<details><summary>Answer</summary>a — the default value is used when no argument is passed.</details>

## Types of Functions

**Q1.** Which function performs a task (and returns nothing)?
- a) `function calculateTotal(p, t) { return p + t; }`
- b) `function printBorder() { console.log('*'.repeat(20)); }`
- c) Both

<details><summary>Answer</summary>b — it prints something but has no `return`.</details>

**Q2.** What does this print?
```js
function calculateTotal(price, tax) {
  return price + tax;
}
console.log(calculateTotal(100, 15));
```
- a) 115
- b) 100
- c) undefined

<details><summary>Answer</summary>a — a value function returns its result to the caller.</details>

**Q3.** Spot the bug: why is `total` undefined?
```js
function calculateTotal(price, tax) {
  console.log(price + tax);
}
const total = calculateTotal(100, 15);
```
- a) `total` should be `let`
- b) the function prints the value but never returns it
- c) the parameters are wrong

<details><summary>Answer</summary>b — a value-calculating function needs a `return` statement.</details>

## Summary

**Q1.** Which is the best default for declaring a variable?
- a) `var`
- b) `let`
- c) `const`

<details><summary>Answer</summary>c — use `const` by default, `let` only when you need to reassign.</details>

**Q2.** What does this print?
```js
let value = 5;
value = '5';
console.log(typeof value);
```
- a) number
- b) string
- c) Error

<details><summary>Answer</summary>b — JavaScript is dynamically typed, so the type follows the current value.</details>

**Q3.** Which pairing is correct?
- a) `typeof null` is "null"
- b) arrays use `{}` and objects use `[]`
- c) objects use `{}` and arrays use `[]`

<details><summary>Answer</summary>c — curly braces make objects, square brackets make arrays.</details>

# Module 6 — Functions Quiz

## Function Declarations vs Expressions

**Q1.** Which one is a function expression?
- a) `function walk() {}`
- b) `const walk = function () {};`
- c) `walk();`

<details><summary>Answer</summary>b — the function has no name and is stored in a variable.</details>

**Q2.** What does this print?
```js
const add = function (a, b) { return a + b; };
console.log(add(2, 3));
```
- a) `5`
- b) `undefined`
- c) `23`

<details><summary>Answer</summary>a — the variable holds the function, so calling it returns 2 + 3.</details>

**Q3.** Which form normally ends with a semicolon?
- a) Function declaration
- b) Function expression
- c) Both

<details><summary>Answer</summary>b — an expression is part of a variable statement, which ends with `;`.</details>

## Hoisting

**Q1.** What does this print?
```js
console.log(hi());
function hi() { return 'hi'; }
```
- a) `hi`
- b) `ReferenceError`
- c) `undefined`

<details><summary>Answer</summary>a — declarations are hoisted, so they can be called before the line they are written on.</details>

**Q2.** What happens here?
```js
bye();
const bye = function () { return 'bye'; };
```
- a) Prints `bye`
- b) `ReferenceError`
- c) Nothing, no error

<details><summary>Answer</summary>b — a const has no value until its line runs.</details>

**Q3.** Which is correct?
- a) Both forms can be called before they are defined
- b) Only function declarations can be called before they are defined
- c) Only function expressions can be called before they are defined

<details><summary>Answer</summary>b — only declarations are hoisted with their body.</details>

## Arguments

**Q1.** What does this print?
```js
function count() { return arguments.length; }
console.log(count(1, 2, 3));
```
- a) `0`
- b) `3`
- c) `undefined`

<details><summary>Answer</summary>b — `arguments` holds every value passed in.</details>

**Q2.** Which is correct about `arguments`?
- a) It is a real array
- b) It looks like an array but has no array methods
- c) It works inside arrow functions

<details><summary>Answer</summary>b — `Array.isArray(arguments)` is false, and arrow functions do not have it.</details>

**Q3.** What does this print?
```js
function first(a) { return a; }
console.log(first(7, 8, 9));
```
- a) `7`
- b) `[7, 8, 9]`
- c) `9`

<details><summary>Answer</summary>a — extra arguments are ignored by named parameters.</details>

## The Rest Operator

**Q1.** What does this print?
```js
function f(...args) { return args.length; }
console.log(f(1, 2, 3, 4));
```
- a) `1`
- b) `4`
- c) `undefined`

<details><summary>Answer</summary>b — rest collects all arguments into an array of length 4.</details>

**Q2.** Spot the bug:
```js
function bad(...args, last) {}
```
- a) Nothing, it is fine
- b) Rest must be the last parameter
- c) Rest cannot be used with functions

<details><summary>Answer</summary>b — `...args` must come last, otherwise it is a SyntaxError.</details>

**Q3.** What is `others` here?
```js
function f(first, ...others) { return others; }
console.log(f(1, 2, 3));
```
- a) `[2, 3]`
- b) `[1, 2, 3]`
- c) `3`

<details><summary>Answer</summary>a — `first` takes 1, rest takes the remaining values.</details>

## Default Parameters

**Q1.** What does this print?
```js
function hi(name = 'friend') { return `Hi, ${name}`; }
console.log(hi());
```
- a) `Hi, undefined`
- b) `Hi, friend`
- c) `Hi, `

<details><summary>Answer</summary>b — the default is used when the argument is missing.</details>

**Q2.** What does this print?
```js
function interest(p, rate = 3.5, years = 5) { return p * rate / 100 * years; }
console.log(interest(10000, undefined, 10));
```
- a) `3500`
- b) `1750`
- c) `NaN`

<details><summary>Answer</summary>a — `undefined` triggers the default rate 3.5, and years is 10.</details>

**Q3.** Which is the best practice?
- a) Put parameters with defaults first
- b) Put parameters with defaults last
- c) Defaults only work with numbers

<details><summary>Answer</summary>b — callers can then leave the defaults out at the end.</details>

## Getters and Setters

**Q1.** How do you read a getter named `details`?
- a) `course.details()`
- b) `course.details`
- c) `course.get(details)`

<details><summary>Answer</summary>b — a getter is read like a normal property, with no parentheses.</details>

**Q2.** What does this print?
```js
const course = {
  name: 'JS', duration: '3 hours',
  get details() { return `${this.name} is ${this.duration}`; },
};
console.log(course.details);
```
- a) `JS is 3 hours`
- b) `undefined is undefined`
- c) `[Function: details]`

<details><summary>Answer</summary>a — `this` is `course`, so it reads name and duration.</details>

**Q3.** When does a setter run?
- a) When you read the property
- b) When you assign to the property
- c) When the object is created

<details><summary>Answer</summary>b — `obj.prop = value` calls the setter with that value.</details>

## Try and Catch

**Q1.** What does this print?
```js
try {
  throw new Error('Oops');
} catch (error) {
  console.log(error.message);
}
```
- a) `Error`
- b) `Oops`
- c) Nothing, the program crashes

<details><summary>Answer</summary>b — `throw` jumps to `catch`, and `error.message` is the text given.</details>

**Q2.** What does this print?
```js
try { console.log('a'); } catch (e) { console.log('b'); } finally { console.log('c'); }
```
- a) `a` then `c`
- b) `a`, `b`, `c`
- c) `c` only

<details><summary>Answer</summary>a — no error means catch is skipped, and finally always runs.</details>

**Q3.** Spot the bug: what is wrong with validating input like this?
```js
function setAge(age) { if (age < 0) { new Error('Negative'); } }
```
- a) Nothing is wrong
- b) The error is created but never thrown
- c) `if` cannot be used with `Error`

<details><summary>Answer</summary>b — you need `throw new Error('Negative')`.</details>

## Local vs Global Scope

**Q1.** What does this print?
```js
const x = 'global';
function f() { const x = 'local'; return x; }
console.log(f(), x);
```
- a) `local global`
- b) `global global`
- c) `local local`

<details><summary>Answer</summary>a — the inner `x` shadows the outer one only inside the function.</details>

**Q2.** What happens here?
```js
if (true) { const inner = 1; }
console.log(inner);
```
- a) Prints `1`
- b) `ReferenceError`
- c) Prints `undefined`

<details><summary>Answer</summary>b — `const` is block-scoped, so `inner` does not exist outside the block.</details>

**Q3.** Which is correct?
- a) Local variables stay alive after the function ends
- b) A function can read a global variable
- c) A global variable cannot be changed inside a function

<details><summary>Answer</summary>b — functions can read (and change `let`) globals; locals disappear when the function ends.</details>

## Let vs Var

**Q1.** What does this print?
```js
function f() { if (true) { var a = 1; } return a; }
console.log(f());
```
- a) `1`
- b) `undefined`
- c) `ReferenceError`

<details><summary>Answer</summary>a — `var` is function-scoped, so it ignores the if block.</details>

**Q2.** What does this print?
```js
console.log(x);
var x = 5;
```
- a) `5`
- b) `undefined`
- c) `ReferenceError`

<details><summary>Answer</summary>b — `var` is hoisted and starts as `undefined`.</details>

**Q3.** In a browser, which attaches to `window` when declared at the top level?
- a) `var`
- b) `let`
- c) `const`

<details><summary>Answer</summary>a — only top-level `var` becomes a `window` property.</details>

## The this Keyword

**Q1.** What does this print?
```js
const course = {
  name: 'JS',
  details() { return this.name; },
};
console.log(course.details());
```
- a) `JS`
- b) `undefined`
- c) `course`

<details><summary>Answer</summary>a — in a method, `this` is the object before the dot.</details>

**Q2.** Spot the bug: why does this print `undefined 1`?
```js
const timer = {
  label: 'Timer',
  start() {
    [1].forEach(function (n) { console.log(`${this.label} ${n}`); });
  },
};
timer.start();
```
- a) `this` is lost inside the normal function callback
- b) `forEach` cannot read objects
- c) `label` is a reserved word

<details><summary>Answer</summary>a — a normal function callback gets its own `this`; use an arrow function to keep the outer one.</details>

**Q3.** What does `new Dog('Marley')` do with `this` inside the `Dog` constructor?
- a) `this` is the new object being created
- b) `this` is `undefined` always
- c) `this` is the `Dog` function

<details><summary>Answer</summary>a — `new` creates an empty object and sets `this` to it. Forgetting `new` breaks this.</details>

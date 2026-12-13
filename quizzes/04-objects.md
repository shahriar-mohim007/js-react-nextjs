# Module 4 Quiz: Objects

## 1. Object Literals

**Q1.** What does this print?
```js
const dog = { name: 'Buddy', age: 3 };
console.log(dog['name']);
```
- a) name
- b) Buddy
- c) undefined

<details><summary>Answer</summary>b - bracket notation looks up the key and returns its value.</details>

**Q2.** What is a function stored inside an object called?
- a) A property
- b) A method
- c) A constructor

<details><summary>Answer</summary>b - a function that belongs to an object is a method.</details>

**Q3.** Which is a valid object literal?
- a) `const dog = [name: 'Buddy']`
- b) `const dog = (name: 'Buddy')`
- c) `const dog = { name: 'Buddy' }`

<details><summary>Answer</summary>c - object literals use curly braces with key: value pairs.</details>

## 2. Factory Functions

**Q1.** What does a factory function do?
- a) Returns a new object
- b) Needs the `new` keyword
- c) Deletes an object

<details><summary>Answer</summary>a - it builds and returns an object each time it is called.</details>

**Q2.** What does this print?
```js
function createCircle(radius) { return { radius }; }
console.log(createCircle(2) === createCircle(2));
```
- a) true
- b) false
- c) 2

<details><summary>Answer</summary>b - each call returns a different object, and objects compare by reference.</details>

**Q3.** Which is the usual naming style for a factory function?
- a) PascalCase like `Circle`
- b) camelCase like `createCircle`
- c) UPPER_CASE

<details><summary>Answer</summary>b - factories are normal functions, so camelCase.</details>

## 3. Constructor Functions

**Q1.** How do you create an object from `function Circle(radius)`?
- a) `Circle(1)`
- b) `new Circle(1)`
- c) `create Circle(1)`

<details><summary>Answer</summary>b - the `new` keyword makes the object and sets `this` to it.</details>

**Q2.** What does `this` point at inside a constructor called with `new`?
- a) The new object
- b) The function itself
- c) Nothing

<details><summary>Answer</summary>a - `new` creates an empty object and binds `this` to it.</details>

**Q3.** Spot the bug:
```js
function Dog(name) { this.name = name; }
const dog = Dog('Buddy');
```
- a) `Dog` should be lower case
- b) `new` is missing
- c) `this` is not allowed

<details><summary>Answer</summary>b - without `new`, no object is created and `dog` is undefined.</details>

## 4. Objects are Dynamic

**Q1.** What does this print?
```js
const dog = { name: 'Buddy' };
dog.age = 3;
console.log(dog.age);
```
- a) 3
- b) undefined
- c) An error

<details><summary>Answer</summary>a - you can add properties after creation, even on a const object.</details>

**Q2.** How do you remove a property?
- a) `remove dog.age`
- b) `delete dog.age`
- c) `dog.age.delete()`

<details><summary>Answer</summary>b - the `delete` operator removes a property.</details>

**Q3.** What does `console.log(dog.age)` print after `delete dog.age`?
- a) null
- b) 0
- c) undefined

<details><summary>Answer</summary>c - a missing property reads as undefined.</details>

## 5. The Constructor Property

**Q1.** What does this print?
```js
function Circle(r) { this.r = r; }
console.log(new Circle(1).constructor === Circle);
```
- a) true
- b) false
- c) Circle

<details><summary>Answer</summary>a - every object points back to the function that built it.</details>

**Q2.** Which constructor builds `{}`?
- a) Object
- b) Array
- c) Function

<details><summary>Answer</summary>a - object literals are made by the built-in Object constructor.</details>

**Q3.** What does `typeof new String('hi')` return?
- a) "string"
- b) "object"
- c) "String"

<details><summary>Answer</summary>b - `new String` makes an object, not a primitive string.</details>

## 6. Functions are Objects

**Q1.** What does `length` give for `function add(a, b) {}`?
- a) 0
- b) 1
- c) 2

<details><summary>Answer</summary>c - it is the number of declared parameters.</details>

**Q2.** Which pair runs a function and sets `this`?
- a) `call` and `apply`
- b) `push` and `pop`
- c) `keys` and `values`

<details><summary>Answer</summary>a - both call the function with a chosen `this`.</details>

**Q3.** How does `apply` take its arguments?
- a) One by one
- b) As an array
- c) As a string

<details><summary>Answer</summary>b - `call` takes them one by one, `apply` takes an array.</details>

## 7. Value vs Reference Types

**Q1.** What does this print?
```js
let a = 10;
let b = a;
a = 20;
console.log(b);
```
- a) 10
- b) 20
- c) undefined

<details><summary>Answer</summary>a - primitives are copied by value.</details>

**Q2.** What does this print?
```js
const d1 = { age: 3 };
const d2 = d1;
d2.age = 4;
console.log(d1.age);
```
- a) 3
- b) 4
- c) undefined

<details><summary>Answer</summary>b - both names point at the same object.</details>

**Q3.** What does `{ age: 3 } === { age: 3 }` return?
- a) true
- b) false
- c) An error

<details><summary>Answer</summary>b - objects are compared by reference, and these are two different objects.</details>

## 8. Enumerating Properties of an Object

**Q1.** What does `for (const key in dog)` loop over?
- a) The values
- b) The keys
- c) The methods only

<details><summary>Answer</summary>b - for...in gives each key; use `dog[key]` for the value.</details>

**Q2.** What does `Object.keys({ a: 1, b: 2 })` return?
- a) `[1, 2]`
- b) `['a', 'b']`
- c) `{ a, b }`

<details><summary>Answer</summary>b - an array of the key names.</details>

**Q3.** What does `'age' in { name: 'Buddy' }` return?
- a) true
- b) false
- c) undefined

<details><summary>Answer</summary>b - there is no `age` key in the object.</details>

## 9. Cloning an Object

**Q1.** Does `const copy = dog;` make a copy?
- a) Yes
- b) No

<details><summary>Answer</summary>b - it only makes a second name for the same object.</details>

**Q2.** What does this print?
```js
const dog = { age: 3 };
const copy = { ...dog, age: 4 };
console.log(dog.age, copy.age);
```
- a) 3 4
- b) 4 4
- c) 3 3

<details><summary>Answer</summary>a - spread copies the keys, then `age: 4` overrides in the copy only.</details>

**Q3.** Which statement about spread and Object.assign copies is true?
- a) They are deep copies
- b) They are shallow copies
- c) They copy only methods

<details><summary>Answer</summary>b - nested objects are still shared between the original and the copy.</details>

## 10. Garbage Collection

**Q1.** Who frees the memory of unused objects in JavaScript?
- a) You, with `free()`
- b) The garbage collector
- c) Nobody

<details><summary>Answer</summary>b - memory management is automatic.</details>

**Q2.** When can an object be collected?
- a) When nothing can reach it any more
- b) After 10 seconds
- c) Only when set to 0

<details><summary>Answer</summary>a - unreachable objects are removed.</details>

**Q3.** What does `dog = null;` do to the object `dog` used to point at?
- a) Nothing can reach it, so it can be collected
- b) It is deleted instantly
- c) It is copied

<details><summary>Answer</summary>a - the reference is dropped; collection happens later, on its own schedule.</details>

## 11. The Built-in Math Object

**Q1.** What does `Math.floor(1.9)` return?
- a) 1
- b) 2
- c) 1.9

<details><summary>Answer</summary>a - floor always rounds down.</details>

**Q2.** What range does `Math.random()` give?
- a) 0 to 1, including 1
- b) 0 up to but not including 1
- c) 1 to 10

<details><summary>Answer</summary>b - it returns a decimal from 0 up to, but never reaching, 1.</details>

**Q3.** What does `Math.max(1, 5, 3)` return?
- a) 1
- b) 3
- c) 5

<details><summary>Answer</summary>c - it returns the largest argument.</details>

## 12. String Methods

**Q1.** What does `'Hello'.indexOf('l')` return?
- a) 2
- b) 3
- c) 1

<details><summary>Answer</summary>a - indexes start at 0, and the first `l` is at position 2.</details>

**Q2.** What does this print?
```js
const s = 'hi';
s.toUpperCase();
console.log(s);
```
- a) HI
- b) hi
- c) undefined

<details><summary>Answer</summary>b - strings are immutable; the method returns a new string.</details>

**Q3.** What does `'a,b'.split(',')` return?
- a) `'ab'`
- b) `['a', 'b']`
- c) `['a,b']`

<details><summary>Answer</summary>b - split cuts the string at each comma into an array.</details>

## 13. Template Literals

**Q1.** Which characters start and end a template literal?
- a) Single quotes
- b) Double quotes
- c) Backticks

<details><summary>Answer</summary>c - backticks allow `${}` and multi-line text.</details>

**Q2.** What does this print?
```js
console.log(`2 + 3 = ${2 + 3}`);
```
- a) 2 + 3 = 5
- b) 2 + 3 = ${2 + 3}
- c) 5

<details><summary>Answer</summary>a - the expression inside `${}` is evaluated.</details>

**Q3.** Which string can span two lines without `\n`?
- a) `'line1 line2'`
- b) A template literal
- c) `"line1 line2"`

<details><summary>Answer</summary>b - template literals keep real line breaks.</details>

## 14. The Date Object

**Q1.** What does `new Date(2024, 0, 15).getMonth()` return?
- a) 0
- b) 1
- c) 15

<details><summary>Answer</summary>a - months are counted from 0, so January is 0.</details>

**Q2.** What does `new Date()` create?
- a) A date at 1 Jan 1970
- b) The current date and time
- c) An empty string

<details><summary>Answer</summary>b - with no arguments it uses right now.</details>

**Q3.** Which method returns a standard text form like `2024-01-15T10:30:00.000Z`?
- a) `toISOString()`
- b) `getDate()`
- c) `parse()`

<details><summary>Answer</summary>a - toISOString gives the ISO 8601 text in UTC.</details>

## 15. Summary of Objects

**Q1.** Which is the convention for a constructor function name?
- a) camelCase
- b) PascalCase
- c) snake_case

<details><summary>Answer</summary>b - PascalCase, like `Dog` or `Circle`, and call it with `new`.</details>

**Q2.** What does this print?
```js
const dog = { name: 'Buddy' };
const same = dog;
same.name = 'Rex';
console.log(dog.name);
```
- a) Buddy
- b) Rex
- c) undefined

<details><summary>Answer</summary>b - objects are reference types, so both names share one object.</details>

**Q3.** How do you make a copy that does not change the original's top-level properties?
- a) `const copy = dog`
- b) `const copy = { ...dog }`
- c) `const copy = dog.constructor`

<details><summary>Answer</summary>b - spread makes a new object (shallow copy).</details>

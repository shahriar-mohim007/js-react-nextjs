# Quiz: Module 5 - Arrays

## 1. Introduction to Arrays

**Q1.** What does this print?
```js
const numbers = [5, 4, 3, 2, 1];
console.log(numbers[1]);
```
- a) 5
- b) 4
- c) 3

<details><summary>Answer</summary>b — indexes start at 0, so index 1 is the second item.</details>

**Q2.** Will this code work?
```js
const numbers = [5, 4, 3];
numbers.push(2);
console.log(numbers.length);
```
- a) Yes, it prints 4
- b) No, TypeError because numbers is const
- c) Yes, it prints 3

<details><summary>Answer</summary>a — const blocks reassignment, not changing the items inside the array.</details>

**Q3.** Which line causes an error?
```js
const list = [1, 2];
list[0] = 9;        // line A
list = [3, 4];      // line B
```
- a) Line A
- b) Line B
- c) Both

<details><summary>Answer</summary>b — reassigning a const variable is an error; editing an item is fine.</details>

## 2. Adding Elements

**Q1.** What does this print?
```js
const a = [2, 3];
a.unshift(1);
console.log(a);
```
- a) [ 2, 3, 1 ]
- b) [ 1, 2, 3 ]
- c) [ 1, 3 ]

<details><summary>Answer</summary>b — unshift adds to the start.</details>

**Q2.** What does this print?
```js
const a = ['a', 'd'];
a.splice(1, 0, 'b', 'c');
console.log(a);
```
- a) [ 'a', 'b', 'c', 'd' ]
- b) [ 'a', 'c', 'd' ]
- c) [ 'b', 'c' ]

<details><summary>Answer</summary>a — a delete count of 0 means nothing is removed, only inserted.</details>

**Q3.** What does push return?
- a) The array
- b) The new length
- c) The added item

<details><summary>Answer</summary>b — push returns the new length of the array.</details>

## 3. Finding Elements (Primitives)

**Q1.** What does this print?
```js
console.log([1, 2, 3].indexOf(7));
```
- a) undefined
- b) 0
- c) -1

<details><summary>Answer</summary>c — indexOf returns -1 when nothing is found.</details>

**Q2.** What does this print?
```js
console.log([1, 2, 1, 3].lastIndexOf(1));
```
- a) 0
- b) 2
- c) 3

<details><summary>Answer</summary>b — the last 1 is at index 2.</details>

**Q3.** Which is correct to check if an array contains 4?
- a) `numbers.includes(4)`
- b) `numbers.has(4)`
- c) `numbers.contains(4)`

<details><summary>Answer</summary>a — includes returns true or false; has and contains do not exist on arrays.</details>

## 4. Finding Elements (Reference Types)

**Q1.** What does this print?
```js
const employees = [{ id: 1, name: 'Alice' }];
console.log(employees.includes({ id: 1, name: 'Alice' }));
```
- a) true
- b) false
- c) TypeError

<details><summary>Answer</summary>b — the look-alike object has a different memory address.</details>

**Q2.** What does find return when nothing matches?
- a) -1
- b) null
- c) undefined

<details><summary>Answer</summary>c — find gives undefined; findIndex gives -1.</details>

**Q3.** Which is correct to get the position of the employee with id 2?
- a) `employees.indexOf(e => e.id === 2)`
- b) `employees.findIndex(e => e.id === 2)`
- c) `employees.find(e => e.id === 2).index`

<details><summary>Answer</summary>b — indexOf compares values, it does not take a callback.</details>

## 5. Arrow Functions

**Q1.** What does this print?
```js
const double = x => x * 2;
console.log(double(4));
```
- a) 8
- b) undefined
- c) x * 2

<details><summary>Answer</summary>a — without curly braces the result is returned automatically.</details>

**Q2.** What does this print?
```js
const double = x => { x * 2 };
console.log(double(4));
```
- a) 8
- b) undefined
- c) 4

<details><summary>Answer</summary>b — with curly braces you must write return.</details>

**Q3.** Which arrow function is written correctly?
- a) `const add = a, b => a + b;`
- b) `const add = (a, b) => a + b;`
- c) `const add = (a, b) -> a + b;`

<details><summary>Answer</summary>b — two or more parameters need parentheses, and the arrow is =>.</details>

## 6. Removing Elements

**Q1.** What does this print?
```js
const a = [1, 2, 3];
console.log(a.pop());
```
- a) 1
- b) 3
- c) [ 1, 2 ]

<details><summary>Answer</summary>b — pop removes and returns the last item.</details>

**Q2.** What is a after this code?
```js
const a = [1, 2, 3];
a.shift();
```
- a) [ 2, 3 ]
- b) [ 1, 2 ]
- c) [ 1, 3 ]

<details><summary>Answer</summary>a — shift removes the first item.</details>

**Q3.** What is a after this code?
```js
const a = [1, 2, 3, 4];
a.splice(1, 2);
```
- a) [ 1, 2 ]
- b) [ 1, 4 ]
- c) [ 2, 3 ]

<details><summary>Answer</summary>b — splice(1, 2) removes two items starting at index 1.</details>

## 7. Emptying an Array

**Q1.** What does this print?
```js
let a = [1, 2, 3];
const b = a;
a = [];
console.log(b);
```
- a) []
- b) [ 1, 2, 3 ]
- c) undefined

<details><summary>Answer</summary>b — a now points to a new array; b still points to the old one.</details>

**Q2.** What does this print?
```js
const a = [1, 2, 3];
const b = a;
a.length = 0;
console.log(b);
```
- a) []
- b) [ 1, 2, 3 ]
- c) 0

<details><summary>Answer</summary>a — length = 0 empties the one shared array.</details>

**Q3.** Which does NOT empty the original array?
- a) `arr.length = 0`
- b) `arr.splice(0)`
- c) `arr = []`

<details><summary>Answer</summary>c — it only points the variable at a new array; the old one is untouched.</details>

## 8. Combining and Slicing Arrays

**Q1.** What does this print?
```js
console.log([1, 2].concat([3, 4]));
```
- a) [ 1, 2, 3, 4 ]
- b) [ [ 1, 2 ], [ 3, 4 ] ]
- c) [ 4, 6 ]

<details><summary>Answer</summary>a — concat joins the items into one new array.</details>

**Q2.** What does this print?
```js
console.log([1, 2, 3, 4].slice(1, 3));
```
- a) [ 2, 3, 4 ]
- b) [ 2, 3 ]
- c) [ 1, 2, 3 ]

<details><summary>Answer</summary>b — the end index (3) is not included.</details>

**Q3.** Does slice change the original array?
- a) Yes
- b) No
- c) Only with no arguments

<details><summary>Answer</summary>b — slice returns a copy; splice is the one that changes the original.</details>

## 9. Spread Operator

**Q1.** What does this print?
```js
const a = [1, 2];
console.log([...a, 3]);
```
- a) [ [ 1, 2 ], 3 ]
- b) [ 1, 2, 3 ]
- c) [ 3, 1, 2 ]

<details><summary>Answer</summary>b — spread unpacks the items of a into the new array.</details>

**Q2.** What does this print?
```js
const a = [1, 2];
const b = [...a];
b.push(3);
console.log(a);
```
- a) [ 1, 2 ]
- b) [ 1, 2, 3 ]
- c) [ 3 ]

<details><summary>Answer</summary>a — spread made a new array, so a is unchanged.</details>

**Q3.** What does this print?
```js
console.log(Math.max(...[3, 9, 4]));
```
- a) 3
- b) 9
- c) NaN

<details><summary>Answer</summary>b — spread turns the array into separate arguments: Math.max(3, 9, 4).</details>

## 10. Iterating an Array

**Q1.** What does this print?
```js
for (const c of ['x', 'y']) console.log(c);
```
- a) 0 then 1
- b) x then y
- c) [ 'x', 'y' ]

<details><summary>Answer</summary>b — for...of gives the values.</details>

**Q2.** What are the forEach callback arguments, in order?
- a) index, value
- b) value, index
- c) value only

<details><summary>Answer</summary>b — the value comes first, then the index.</details>

**Q3.** Which loop lets you stop early with break?
- a) forEach
- b) for...of
- c) both

<details><summary>Answer</summary>b — break works in for...of, not inside a forEach callback.</details>

## 11. Joining Arrays

**Q1.** What does this print?
```js
console.log(['a', 'b', 'c'].join());
```
- a) abc
- b) a,b,c
- c) a b c

<details><summary>Answer</summary>b — the default separator is a comma.</details>

**Q2.** What does this print?
```js
console.log('a-b-c'.split('-'));
```
- a) [ 'a', 'b', 'c' ]
- b) 'abc'
- c) [ 'a-b-c' ]

<details><summary>Answer</summary>a — split cuts the string at every separator into an array.</details>

**Q3.** What does this print?
```js
console.log('My Post'.toLowerCase().split(' ').join('-'));
```
- a) my post
- b) My-Post
- c) my-post

<details><summary>Answer</summary>c — lowercase, split into words, join with a dash.</details>

## 12. Sorting Arrays

**Q1.** What does this print?
```js
console.log([10, 9, 1, 100].sort());
```
- a) [ 1, 9, 10, 100 ]
- b) [ 1, 10, 100, 9 ]
- c) [ 100, 10, 9, 1 ]

<details><summary>Answer</summary>b — sort() compares items as strings, so "10" comes before "9".</details>

**Q2.** How do you sort numbers from smallest to biggest?
- a) `numbers.sort((a, b) => a - b)`
- b) `numbers.sort()`
- c) `numbers.sort((a, b) => b - a)`

<details><summary>Answer</summary>a — a compare function with a - b sorts numbers ascending.</details>

**Q3.** What does this print?
```js
const c = ['c', 'd', 'b', 'a'];
c.sort();
console.log(c);
```
- a) [ 'c', 'd', 'b', 'a' ]
- b) [ 'a', 'b', 'c', 'd' ]
- c) [ 'd', 'c', 'b', 'a' ]

<details><summary>Answer</summary>b — sort changes the original array (even though it is const).</details>

## 13. Testing the Elements of an Array

**Q1.** What does this print?
```js
console.log([1, 2, 3].every(n => n > 1));
```
- a) true
- b) false
- c) 2

<details><summary>Answer</summary>b — every needs all items to pass, and 1 fails.</details>

**Q2.** What does this print?
```js
console.log([1, 2, 3].some(n => n > 2));
```
- a) true
- b) false
- c) 3

<details><summary>Answer</summary>a — some needs at least one item to pass, and 3 does.</details>

**Q3.** What does this print?
```js
console.log([].every(n => n > 0));
```
- a) true
- b) false
- c) undefined

<details><summary>Answer</summary>a — no item fails the test, so every is true on an empty array.</details>

## 14. Filtering an Array

**Q1.** What does this print?
```js
console.log([1, 2, 3, 4, 5, 6].filter(n => n % 2 === 0));
```
- a) [ 1, 3, 5 ]
- b) [ 2, 4, 6 ]
- c) 3

<details><summary>Answer</summary>b — filter keeps items where the callback returns true.</details>

**Q2.** Does filter change the original array?
- a) Yes
- b) No
- c) Only if nothing matches

<details><summary>Answer</summary>b — filter returns a new array.</details>

**Q3.** What is the callback passed to filter called?
- a) A predicate
- b) A constructor
- c) A getter

<details><summary>Answer</summary>a — a predicate is a function that returns true or false.</details>

## 15. Mapping an Array

**Q1.** What does this print?
```js
console.log([1, 2, 3].map(n => n * 2));
```
- a) [ 2, 4, 6 ]
- b) 12
- c) [ 1, 2, 3 ]

<details><summary>Answer</summary>a — map returns a new array with each item transformed.</details>

**Q2.** What does this print?
```js
const employees = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];
console.log(employees.map(e => e.name));
```
- a) [ 'Alice', 'Bob' ]
- b) [ 1, 2 ]
- c) 'AliceBob'

<details><summary>Answer</summary>a — each employee is replaced by its name.</details>

**Q3.** What does this print?
```js
console.log([1, 2, 3, 4].filter(n => n > 2).map(n => n * 10));
```
- a) [ 30, 40 ]
- b) [ 10, 20, 30, 40 ]
- c) [ 3, 4 ]

<details><summary>Answer</summary>a — filter keeps 3 and 4 first, then map multiplies them by 10.</details>

## 16. Reducing an Array

**Q1.** What does this print?
```js
console.log([1, 2, 3, 4].reduce((total, n) => total + n, 0));
```
- a) 10
- b) [ 1, 2, 3, 4 ]
- c) 0

<details><summary>Answer</summary>a — reduce adds each item to the running total, starting at 0.</details>

**Q2.** What is the second argument of reduce (the 0 above)?
- a) The index to start at
- b) The starting value of the accumulator
- c) The number of items to skip

<details><summary>Answer</summary>b — it is the first value of the accumulator.</details>

**Q3.** What happens here?
```js
[].reduce((a, b) => a + b);
```
- a) Returns 0
- b) Returns undefined
- c) Throws a TypeError

<details><summary>Answer</summary>c — reduce on an empty array with no start value throws; always pass a start value.</details>

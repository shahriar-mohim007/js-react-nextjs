# Quiz: Module 7 - Destructuring and Spread

## 1. Array Destructuring

**Q1.** What does this print?
```js
const [a, , c] = ['x', 'y', 'z'];
console.log(a, c);
```
- a) x y
- b) x z
- c) y z

<details><summary>Answer</summary>b — the empty slot between the commas skips 'y'.</details>

**Q2.** What does this print?
```js
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);
```
- a) 1 2
- b) 2 1
- c) 2 2

<details><summary>Answer</summary>b — the right side is built first, then assigned back in swapped order.</details>

**Q3.** What is `others`?
```js
const [first, ...others] = [5, 4, 3];
```
- a) 4
- b) [ 4, 3 ]
- c) [ 5, 4, 3 ]

<details><summary>Answer</summary>b — rest collects every remaining item into a new array.</details>

## 2. Object Destructuring

**Q1.** What does this print?
```js
const dog = { name: 'Buddy', age: 3 };
const { age, name } = dog;
console.log(name, age);
```
- a) Buddy 3
- b) 3 Buddy
- c) undefined undefined

<details><summary>Answer</summary>a — objects match by name, so the order of the variables does not matter.</details>

**Q2.** What does this print?
```js
const { weight } = { name: 'Buddy' };
console.log(weight);
```
- a) null
- b) undefined
- c) A ReferenceError is thrown

<details><summary>Answer</summary>b — a missing key gives undefined, not an error.</details>

**Q3.** Which line is the bug?
```js
const user = { id: 1, email: 'a@b.com' };
const { id, mail } = user;
console.log(mail);
```
- a) It throws because mail is not a key
- b) It prints 'a@b.com'
- c) It prints undefined (the key is `email`, not `mail`)

<details><summary>Answer</summary>c — a typo in the name silently gives undefined.</details>

## 3. Renaming and Defaults

**Q1.** What is the new variable name?
```js
const { name: dogName } = { name: 'Buddy' };
```
- a) name
- b) dogName
- c) Both name and dogName

<details><summary>Answer</summary>b — the key is on the left of the colon, the new variable is on the right.</details>

**Q2.** What does this print?
```js
const { weight = 0 } = { name: 'Buddy' };
console.log(weight);
```
- a) 0
- b) undefined
- c) null

<details><summary>Answer</summary>a — the default is used because weight is undefined.</details>

**Q3.** What does this print?
```js
const { size = 5 } = { size: null };
console.log(size);
```
- a) 5
- b) null
- c) undefined

<details><summary>Answer</summary>b — defaults only apply to undefined, not null.</details>

## 4. Nested Destructuring

**Q1.** What does this print?
```js
const order = { customer: { name: 'Sara' } };
const { customer: { name } } = order;
console.log(name);
```
- a) Sara
- b) { name: 'Sara' }
- c) undefined

<details><summary>Answer</summary>a — it digs into customer and takes name.</details>

**Q2.** Is `customer` a variable after this line?
```js
const { customer: { name } } = { customer: { name: 'Sara' } };
```
- a) Yes, both customer and name
- b) No, only name
- c) Yes, only customer

<details><summary>Answer</summary>b — customer is just the path to name.</details>

**Q3.** What does this print?
```js
const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }];
const [, { name }] = employees;
console.log(name);
```
- a) Ana
- b) Ben
- c) 2

<details><summary>Answer</summary>b — the comma skips the first item, then name is taken from the second.</details>

## 5. Destructuring Function Parameters

**Q1.** What does this print?
```js
function greet({ name, age = 1 }) {
  return `${name} is ${age}`;
}
console.log(greet({ name: 'Rex' }));
```
- a) Rex is undefined
- b) Rex is 1
- c) Rex is 0

<details><summary>Answer</summary>b — age is missing, so the default 1 is used.</details>

**Q2.** What happens here?
```js
function connect({ host = 'localhost' }) {
  return host;
}
connect();
```
- a) Returns 'localhost'
- b) Returns undefined
- c) Throws a TypeError

<details><summary>Answer</summary>c — there is nothing to destructure; add `= {}` after the pattern to fix it.</details>

**Q3.** In React, `function Card({ title })` receives...
- a) the title string directly
- b) one props object
- c) an array of props

<details><summary>Answer</summary>b — React passes a single props object and the function destructures it.</details>

## 6. Object Spread and Rest

**Q1.** What does this print?
```js
console.log({ ...{ x: 1, y: 2 }, ...{ y: 3 } });
```
- a) { x: 1, y: 2 }
- b) { x: 1, y: 3 }
- c) { x: 1, y: 2, y: 3 }

<details><summary>Answer</summary>b — the later spread overrides the earlier one for the same key.</details>

**Q2.** What does this print?
```js
const post = { author: { name: 'Sam' } };
const copy = { ...post };
copy.author.name = 'Alex';
console.log(post.author.name);
```
- a) Sam
- b) Alex
- c) undefined

<details><summary>Answer</summary>b — spread is a shallow copy, so the nested object is shared.</details>

**Q3.** What is `rest`?
```js
const { id, ...rest } = { id: 1, name: 'Sara', age: 30 };
```
- a) { name: 'Sara', age: 30 }
- b) [ 'Sara', 30 ]
- c) { id: 1, name: 'Sara', age: 30 }

<details><summary>Answer</summary>a — rest in an object pattern is a new object with the remaining keys.</details>

## 7. Optional Chaining and Nullish

**Q1.** What does this print?
```js
const guest = { name: 'Guest' };
console.log(guest.address?.city);
```
- a) undefined
- b) null
- c) A TypeError is thrown

<details><summary>Answer</summary>a — ?. stops at the missing address and returns undefined.</details>

**Q2.** What does this print?
```js
const count = 0;
console.log(count || 10, count ?? 10);
```
- a) 10 10
- b) 0 0
- c) 10 0

<details><summary>Answer</summary>c — || replaces any falsy value, ?? only replaces null and undefined.</details>

**Q3.** What does this print?
```js
const api = {};
console.log(api.logout?.());
```
- a) undefined
- b) null
- c) A TypeError is thrown

<details><summary>Answer</summary>a — ?.() skips the call when the function does not exist.</details>

## 8. Summary of Destructuring and Spread

**Q1.** Which line swaps a and b?
- a) `[a, b] = [b, a];`
- b) `{ a, b } = { b, a };`
- c) `a = b; b = a;`

<details><summary>Answer</summary>a — array destructuring assignment swaps without a temp variable.</details>

**Q2.** What does this print?
```js
const user = { name: 'Sara', email: null };
console.log(user.email ?? 'no email', user.phone?.number ?? 'no phone');
```
- a) null undefined
- b) no email no phone
- c) A TypeError is thrown

<details><summary>Answer</summary>b — null and undefined both fall through ?? to the fallback.</details>

**Q3.** Which creates an updated copy without changing the original?
- a) `user.age = 31`
- b) `const copy = user; copy.age = 31;`
- c) `const copy = { ...user, age: 31 };`

<details><summary>Answer</summary>c — spread builds a new object; the other two change the original.</details>

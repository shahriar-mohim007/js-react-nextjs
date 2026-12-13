# Module 3 Quiz: Control Flow

## If-Else Statements

**Q1.** What does this print?
```js
const hour = 15;
if (hour < 12) console.log('Morning');
else if (hour < 18) console.log('Afternoon');
else console.log('Evening');
```
- a) Morning
- b) Afternoon
- c) Evening

<details><summary>Answer</summary>b — 15 is not below 12, but it is below 18, so the first true branch runs.</details>

**Q2.** What does this print?
```js
const x = 5;
if (x > 3) console.log('A');
else if (x > 1) console.log('B');
```
- a) A
- b) B
- c) A and B

<details><summary>Answer</summary>a — only the first true branch in an else-if chain runs.</details>

**Q3.** Which one is the bug?
- a) `if (age >= 18) { ... }`
- b) `if (age = 18) { ... }`
- c) `if (age === 18) { ... }`

<details><summary>Answer</summary>b — a single `=` assigns instead of comparing.</details>

## Switch-Case Statements

**Q1.** What does this print?
```js
switch ('b') {
  case 'a': console.log('A'); break;
  case 'b': console.log('B'); break;
  default: console.log('Other');
}
```
- a) A
- b) B
- c) Other

<details><summary>Answer</summary>b — the matching case runs and break stops the switch.</details>

**Q2.** What does this print?
```js
switch (1) {
  case 1: console.log('one');
  case 2: console.log('two'); break;
}
```
- a) one
- b) two
- c) one then two

<details><summary>Answer</summary>c — case 1 has no break, so it falls through into case 2.</details>

**Q3.** When does `default` run?
- a) Always, at the end
- b) When no case matches
- c) Only when the value is undefined

<details><summary>Answer</summary>b — default is the fallback when nothing else matches.</details>

## For Loops

**Q1.** What does this print?
```js
for (let i = 0; i < 3; i++) console.log(i);
```
- a) 0 1 2
- b) 1 2 3
- c) 0 1 2 3

<details><summary>Answer</summary>a — it starts at 0 and stops before 3.</details>

**Q2.** What does this print?
```js
for (let i = 1; i <= 9; i += 4) console.log(i);
```
- a) 1 5 9
- b) 1 4 8
- c) 1 5

<details><summary>Answer</summary>a — i goes 1, 5, 9 and 13 fails the condition.</details>

**Q3.** Which part of a for loop runs after every round?
- a) The start
- b) The condition
- c) The step

<details><summary>Answer</summary>c — the step (like i++) runs after each round.</details>

## While Loops

**Q1.** What does this print?
```js
let n = 3;
while (n > 0) { console.log(n); n--; }
```
- a) 3 2 1
- b) 3 2 1 0
- c) 2 1 0

<details><summary>Answer</summary>a — it stops once n is 0 because 0 > 0 is false.</details>

**Q2.** How many times does this loop run?
```js
let i = 5;
while (i < 3) { i++; }
```
- a) 0
- b) 1
- c) 3

<details><summary>Answer</summary>a — the condition is checked first and is already false.</details>

**Q3.** Which is the main risk of a while loop?
- a) It runs too fast
- b) The condition never becomes false
- c) It cannot use numbers

<details><summary>Answer</summary>b — if nothing changes the condition, the loop never ends.</details>

## Do-While Loops

**Q1.** What does this print?
```js
let x = 10;
do { console.log(x); } while (x < 5);
```
- a) Nothing
- b) 10
- c) 10 printed forever

<details><summary>Answer</summary>b — the block runs once before the condition is checked.</details>

**Q2.** What is the key difference from `while`?
- a) do-while checks the condition after the block
- b) do-while is faster
- c) do-while cannot use break

<details><summary>Answer</summary>a — so a do-while block always runs at least once.</details>

**Q3.** Which is correct syntax?
- a) `do { ... } while (cond)`
- b) `do (cond) { ... }`
- c) `while { ... } do (cond)`

<details><summary>Answer</summary>a — the block comes first, then while with the condition.</details>

## Infinite Loops

**Q1.** Why is this loop infinite?
```js
let i = 0;
while (i < 3) { console.log(i); }
```
- a) i is not changed inside the loop
- b) while cannot use numbers
- c) console.log blocks the loop

<details><summary>Answer</summary>a — i stays 0, so i < 3 is always true.</details>

**Q2.** Why is this loop infinite?
```js
for (let i = 0; i < 3; i--) { }
```
- a) i starts at 0
- b) i moves away from the end condition
- c) the body is empty

<details><summary>Answer</summary>b — i goes -1, -2, -3 and is always less than 3.</details>

**Q3.** How do you stop an infinite loop running in Node?
- a) Press Ctrl + C
- b) Wait for it to finish
- c) Type `exit` in the terminal

<details><summary>Answer</summary>a — Ctrl + C interrupts the running program.</details>

## For-In Loops

**Q1.** What does this print?
```js
const dog = { name: 'Marley', age: 3 };
for (const key in dog) console.log(key);
```
- a) Marley 3
- b) name age
- c) 0 1

<details><summary>Answer</summary>b — for-in gives the keys of an object.</details>

**Q2.** How do you read the value inside a for-in loop?
- a) `dog.key`
- b) `dog[key]`
- c) `key.value`

<details><summary>Answer</summary>b — `dog.key` looks for a property literally named "key", so use bracket notation.</details>

**Q3.** What is `typeof index` in `for (const index in ['a', 'b'])`?
- a) "number"
- b) "string"
- c) "object"

<details><summary>Answer</summary>b — for-in always gives keys as strings, even for array indexes.</details>

## For-Of Loops

**Q1.** What does this print?
```js
for (const n of [5, 4]) console.log(n);
```
- a) 0 1
- b) 5 4
- c) 4 5

<details><summary>Answer</summary>b — for-of gives the values in order.</details>

**Q2.** Which loop should you use to get the values of an array?
- a) for-in
- b) for-of
- c) do-while

<details><summary>Answer</summary>b — for-of is built for values, for-in gives indexes.</details>

**Q3.** What happens with `for (const x of { a: 1 })`?
- a) It prints 1
- b) It prints a
- c) It throws an error

<details><summary>Answer</summary>c — plain objects are not iterable, use for-in instead.</details>

## Break and Continue

**Q1.** What does this print?
```js
for (let i = 1; i <= 5; i++) {
  if (i === 3) break;
  console.log(i);
}
```
- a) 1 2
- b) 1 2 4 5
- c) 1 2 3

<details><summary>Answer</summary>a — break leaves the loop when i is 3.</details>

**Q2.** What does this print?
```js
for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}
```
- a) 1 2
- b) 1 2 4 5
- c) 1 2 3 4 5

<details><summary>Answer</summary>b — continue skips only the round where i is 3.</details>

**Q3.** What is the difference between break and continue?
- a) break skips one round, continue ends the loop
- b) break ends the loop, continue skips one round
- c) They do the same thing

<details><summary>Answer</summary>b — break exits the loop, continue jumps to the next round.</details>

## Exercise: Max of Two Numbers

**Q1.** What does `maxNum(2, 1)` return with `return num1 >= num2 ? num1 : num2;`?
- a) 1
- b) 2
- c) true

<details><summary>Answer</summary>b — 2 >= 1 is true, so the first value (num1) is returned.</details>

**Q2.** What does this ternary return?
```js
const r = 4 > 9 ? 'yes' : 'no';
```
- a) 'yes'
- b) 'no'
- c) false

<details><summary>Answer</summary>b — the condition is false, so the part after the colon is used.</details>

**Q3.** What does `maxNum(5, 5)` return?
- a) 5
- b) undefined
- c) an error

<details><summary>Answer</summary>a — equal numbers return either one, and both are 5.</details>

## Exercise: FizzBuzz

**Q1.** What does `fizzBuzz(15)` return?
- a) 'Fizz'
- b) 'Buzz'
- c) 'FizzBuzz'

<details><summary>Answer</summary>c — 15 is divisible by both 3 and 5.</details>

**Q2.** Why check the "both" case first?
- a) It is faster
- b) 15 is also divisible by 3, so checking Fizz first would return 'Fizz'
- c) JavaScript requires it

<details><summary>Answer</summary>b — the first matching return wins, so the most specific case must come first.</details>

**Q3.** What does `fizzBuzz(7)` return?
- a) '7'
- b) 7
- c) undefined

<details><summary>Answer</summary>b — it returns the original number, not a string.</details>

## Exercise: Even and Odd Numbers

**Q1.** What is `7 % 2`?
- a) 3
- b) 1
- c) 0

<details><summary>Answer</summary>b — 7 divided by 2 leaves a remainder of 1.</details>

**Q2.** Which check finds even numbers?
- a) `number % 2 === 0`
- b) `number % 2 !== 0`
- c) `number / 2 === 0`

<details><summary>Answer</summary>a — an even number has no remainder when divided by 2.</details>

**Q3.** What does displayOddNumbers([1, 2, 3, 4]) log?
- a) 2 4
- b) 1 3
- c) 1 2 3 4

<details><summary>Answer</summary>b — it keeps numbers where number % 2 !== 0.</details>

## Summary of Control Flow

**Q1.** Which loop always runs its block at least once?
- a) for
- b) while
- c) do-while

<details><summary>Answer</summary>c — do-while checks the condition after the block.</details>

**Q2.** What does this print?
```js
for (let i = 1; i <= 4; i++) {
  if (i === 2) continue;
  if (i === 4) break;
  console.log(i);
}
```
- a) 1 3
- b) 1 2 3
- c) 1 3 4

<details><summary>Answer</summary>a — 2 is skipped by continue and the loop ends at 4 before printing.</details>

**Q3.** Which loop is made for the keys of an object?
- a) for-of
- b) for-in
- c) do-while

<details><summary>Answer</summary>b — for-in loops over keys, for-of loops over array values.</details>

# Module 9 — Async JavaScript Quiz

## Synchronous vs asynchronous

**Q1.** What does this print?
```js
console.log('a');
setTimeout(() => console.log('b'), 10);
console.log('c');
```
- a) `a b c`
- b) `a c b`
- c) `b a c`

<details><summary>Answer</summary>b — the timer callback runs later, after the plain code finishes.</details>

**Q2.** Which is "blocking"?
- a) A busy `while` loop that runs for 2 seconds
- b) `setTimeout(fn, 2000)`
- c) A promise that resolves in 2 seconds

<details><summary>Answer</summary>a — it holds the one thread so nothing else can run; the other two let the program carry on.</details>

**Q3.** Why must waiting for data not block the program?
- a) Data requests are always fast
- b) A blocked program freezes everything else, like clicks and other requests
- c) Blocking code is a syntax error

<details><summary>Answer</summary>b — JavaScript has one thread, so a blocked thread means a frozen app.</details>

## Callbacks and setTimeout

**Q1.** What is a callback?
- a) A function passed to another function to be called later
- b) A function that calls itself
- c) A function that returns a promise

<details><summary>Answer</summary>a — the receiving function decides when to call it.</details>

**Q2.** What does `setTimeout(fn, 0)` do?
- a) Runs `fn` immediately, before the next line
- b) Runs `fn` after the current synchronous code finishes
- c) Does nothing, 0 is invalid

<details><summary>Answer</summary>b — even with 0 ms the callback waits for the current code to end.</details>

**Q3.** What is the main problem with callback hell?
- a) It runs slower
- b) Deep nesting makes code hard to read and error handling repeated
- c) Callbacks cannot be nested

<details><summary>Answer</summary>b — the "pyramid of doom" is hard to follow and each level needs its own error check.</details>

## Promises basics

**Q1.** Which are the three states of a promise?
- a) start, running, end
- b) pending, fulfilled, rejected
- c) open, closed, failed

<details><summary>Answer</summary>b — it starts pending, then settles as fulfilled or rejected.</details>

**Q2.** What does this print?
```js
new Promise((resolve, reject) => reject(new Error('no')))
  .then(() => console.log('then'))
  .catch((e) => console.log(e.message))
  .finally(() => console.log('finally'));
```
- a) `then` `finally`
- b) `no` `finally`
- c) `no`

<details><summary>Answer</summary>b — `.then` is skipped, `.catch` handles the error, `.finally` always runs.</details>

**Q3.** Spot the bug: why is the promise still pending forever?
```js
const p = new Promise((resolve, reject) => {
  console.log('working');
});
```
- a) `resolve` or `reject` is never called
- b) `console.log` blocks promises
- c) Promises need `async`

<details><summary>Answer</summary>a — a promise only settles when you call `resolve` or `reject`.</details>

## Promise chaining

**Q1.** What does this print?
```js
Promise.resolve(2)
  .then((n) => n * 2)
  .then((n) => n + 1)
  .then((n) => console.log(n));
```
- a) `4`
- b) `5`
- c) `6`

<details><summary>Answer</summary>b — 2 * 2 = 4, then 4 + 1 = 5; each returned value feeds the next `.then`.</details>

**Q2.** Spot the bug: why does this print `undefined`?
```js
Promise.resolve(1)
  .then((n) => { n * 2; })
  .then((v) => console.log(v));
```
- a) `n * 2` is invalid
- b) The first `.then` has no `return`
- c) `console.log` cannot print numbers

<details><summary>Answer</summary>b — with braces you must `return`, or the next step gets `undefined`.</details>

**Q3.** If the first `.then` in a chain fails, what happens to the next `.then` steps?
- a) They still run
- b) They are skipped until a `.catch`
- c) The program exits

<details><summary>Answer</summary>b — a rejection skips ahead to the nearest `.catch`.</details>

## Promise combinators

**Q1.** What does `Promise.all` do if one promise rejects?
- a) Waits for the rest, then resolves
- b) Rejects right away with that error
- c) Ignores the failed one

<details><summary>Answer</summary>b — `Promise.all` fails fast on the first rejection.</details>

**Q2.** Which one tells you what happened to every promise, never rejecting?
- a) `Promise.all`
- b) `Promise.race`
- c) `Promise.allSettled`

<details><summary>Answer</summary>c — it returns a `{ status, value | reason }` object for each promise.</details>

**Q3.** What does this print?
```js
const wait = (ms, v) => new Promise((r) => setTimeout(r, ms, v));
Promise.race([wait(80, 'slow'), wait(10, 'fast')]).then(console.log);
```
- a) `slow`
- b) `fast`
- c) `['slow', 'fast']`

<details><summary>Answer</summary>b — `race` takes the first promise to settle; `Promise.any` would also give `fast`.</details>

## async / await

**Q1.** What does an `async` function always return?
- a) The plain value
- b) A promise
- c) `undefined`

<details><summary>Answer</summary>b — a returned value is wrapped in a fulfilled promise.</details>

**Q2.** What does `await` pause?
- a) The whole program
- b) Only the async function it is in
- c) Only the next line of the file

<details><summary>Answer</summary>b — other code keeps running while that function waits.</details>

**Q3.** Which is correct?
- a) `function load() { const u = await getUser(1); }`
- b) `async function load() { const u = await getUser(1); }`
- c) `async function load() { const u = getUser(1).await; }`

<details><summary>Answer</summary>b — `await` is only allowed inside an `async` function (in these CommonJS files).</details>

## Error handling in async code

**Q1.** What does this print?
```js
async function run() {
  try {
    await Promise.reject(new Error('fail'));
  } catch (e) {
    console.log('caught ' + e.message);
  } finally {
    console.log('done');
  }
}
run();
```
- a) `caught fail` `done`
- b) `done`
- c) `caught fail`

<details><summary>Answer</summary>a — `await` turns the rejection into a throw, then `finally` always runs.</details>

**Q2.** Spot the bug: why does this print `undefined`?
```js
async function show() {
  const user = getUser(1); // resolves with { name: 'Ana' }
  console.log(user.name);
}
```
- a) `getUser` is broken
- b) `await` is missing, so `user` is a promise
- c) `.name` is not allowed

<details><summary>Answer</summary>b — without `await` you hold the promise, not the value.</details>

**Q3.** An async function throws an error. What does the caller get?
- a) The error is thrown right away, outside any promise
- b) A rejected promise
- c) `undefined`

<details><summary>Answer</summary>b — errors inside `async` functions become rejected promises; use `await` in try/catch or `.catch`.</details>

## Sequential vs parallel

**Q1.** Three independent lookups take 30 ms each. About how long does `await` in a `for...of` loop take?
- a) 30 ms
- b) 90 ms
- c) 3 ms

<details><summary>Answer</summary>b — each await finishes before the next starts: 3 x 30 ms.</details>

**Q2.** Which runs the three lookups in parallel?
- a) `await Promise.all(ids.map((id) => getUser(id)))`
- b) `for (const id of ids) { await getUser(id); }`
- c) `ids.forEach(async (id) => await getUser(id))` and then using the results right away

<details><summary>Answer</summary>a — `map` starts all of them, `Promise.all` waits for all; `forEach` does not wait for async callbacks.</details>

**Q3.** When should you await one after another?
- a) When each step needs the previous result
- b) Always
- c) Never

<details><summary>Answer</summary>a — dependent steps (user, then their manager) must run in order.</details>

## The event loop

**Q1.** What does this print?
```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
```
- a) `1 2 3 4`
- b) `1 4 3 2`
- c) `1 3 4 2`

<details><summary>Answer</summary>b — sync code first (1, 4), then promise microtasks (3), then timers (2).</details>

**Q2.** What does this print?
```js
async function f() {
  console.log('a');
  await null;
  console.log('b');
}
f();
console.log('c');
```
- a) `a b c`
- b) `a c b`
- c) `c a b`

<details><summary>Answer</summary>b — code before the first `await` is sync; the rest runs later as a microtask.</details>

**Q3.** What does this print?
```js
setTimeout(() => console.log('timeout'), 0);
queueMicrotask(() => console.log('micro 1'));
Promise.resolve().then(() => console.log('micro 2'));
console.log('sync');
```
- a) `sync micro 1 micro 2 timeout`
- b) `sync timeout micro 1 micro 2`
- c) `timeout sync micro 1 micro 2`

<details><summary>Answer</summary>a — sync first, then microtasks in queue order, then the timer.</details>

## Summary of async

**Q1.** Which pair is correct?
- a) `Promise.all` = first to finish, `Promise.race` = all finish
- b) `Promise.all` = all must succeed, `Promise.any` = first success
- c) `Promise.any` = first to settle, `Promise.allSettled` = first success

<details><summary>Answer</summary>b — `all` needs every one to succeed; `any` takes the first success.</details>

**Q2.** Spot the bug: what is wrong here?
```js
async function load() {
  try {
    return getUser(99); // rejects
  } catch (error) {
    return 'Guest';
  }
}
```
- a) `catch` never runs because there is no `await`
- b) `return` is not allowed in `try`
- c) `async` functions cannot use `catch`

<details><summary>Answer</summary>a — the promise is returned unawaited, so its rejection skips the catch; write `return await getUser(99)`.</details>

**Q3.** Where do you most often meet async/await in Next.js?
- a) Server components and server actions fetching data
- b) CSS files
- c) `package.json`

<details><summary>Answer</summary>a — they `await` data, so everything in this module applies directly.</details>

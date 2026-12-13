// Topic: The event loop (sync code, microtasks, macrotasks)

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

// JavaScript runs ONE thing at a time. The event loop picks the next job:
//   1. All plain (synchronous) code runs first, to the end.
//   2. Then ALL microtasks: promise .then callbacks, await continuations, queueMicrotask.
//   3. Then ONE macrotask (setTimeout callback), then microtasks again, and so on.
// So: sync first, then promises, then timers (even setTimeout with 0 ms).

// 1. THE BASIC ORDER
function puzzle1() {
  console.log('sync 1');
  setTimeout(() => console.log('timeout'), 0);
  Promise.resolve().then(() => console.log('promise'));
  console.log('sync 2');
}
// Output: sync 1
// Output: sync 2
// Output: promise
// Output: timeout

// 2. SEVERAL OF EACH: same kind keeps its order
function puzzle2() {
  setTimeout(() => console.log('timeout A'), 0);
  Promise.resolve().then(() => console.log('promise 1'));
  queueMicrotask(() => console.log('microtask 2'));
  setTimeout(() => console.log('timeout B'), 0);
  console.log('sync');
}
// Output: sync
// Output: promise 1
// Output: microtask 2
// Output: timeout A
// Output: timeout B

// 3. async FUNCTIONS: code before the first await is sync, the rest is a microtask
async function task() {
  console.log('task start');
  await null;
  console.log('task resumed');
}
function puzzle3() {
  console.log('before');
  task();
  console.log('after');
}
// Output: before
// Output: task start
// Output: after
// Output: task resumed

// 4. A MICROTASK CAN QUEUE MORE MICROTASKS: they all finish before any timer
function puzzle4() {
  setTimeout(() => console.log('timeout'), 0);
  Promise.resolve()
    .then(() => console.log('then 1'))
    .then(() => console.log('then 2'));
  console.log('sync');
}
// Output: sync
// Output: then 1
// Output: then 2
// Output: timeout

async function main() {
  puzzle1();
  await wait(20);
  puzzle2();
  await wait(20);
  puzzle3();
  await wait(20);
  puzzle4();
  await wait(20);
}
main();

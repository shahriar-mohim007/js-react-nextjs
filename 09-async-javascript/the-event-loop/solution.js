// SOLUTION: The event loop
// Run with: node 09-async-javascript/the-event-loop/solution.js

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

// TODO 1
function task1() {
  console.log('A');
  setTimeout(() => console.log('B'), 0);
  Promise.resolve().then(() => console.log('C'));
  console.log('D');
}
// Output: A
// Output: D
// Output: C
// Output: B

// TODO 2 (guess: 1 5 3 4 2)
function task2() {
  console.log('1');
  setTimeout(() => console.log('2'), 0);
  Promise.resolve().then(() => console.log('3'));
  queueMicrotask(() => console.log('4'));
  console.log('5');
}
// Output: 1
// Output: 5
// Output: 3
// Output: 4
// Output: 2

// TODO 3
async function run() {
  console.log('x');
  await null;
  console.log('z');
}
function task3() {
  run();
  console.log('y');
}
// Output: x
// Output: y
// Output: z

async function main() {
  task1();
  await wait(20);
  task2();
  await wait(20);
  task3();
  await wait(20);
}
main();

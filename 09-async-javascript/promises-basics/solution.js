// SOLUTION: Promises basics
// Run with: node 09-async-javascript/promises-basics/solution.js

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

// TODO 1
function task1() {
  return wait(10, 'Hello promise').then((value) => console.log(value));
}
// Output: Hello promise

// TODO 2
function checkStock(count) {
  return new Promise((resolve, reject) => {
    if (count > 0) {
      resolve('in stock');
    } else {
      reject(new Error('out of stock'));
    }
  });
}
function task2() {
  return checkStock(0)
    .then((value) => console.log(value))
    .catch((error) => console.log(error.message))
    .finally(() => console.log('done'));
}
// Output: out of stock
// Output: done

// TODO 3
function delayedDouble(n) {
  return new Promise((resolve, reject) => {
    if (typeof n !== 'number') {
      reject(new Error('Not a number'));
    } else {
      setTimeout(() => resolve(n * 2), 10);
    }
  });
}
function task3() {
  return delayedDouble(4)
    .then((result) => console.log(result))
    .then(() => delayedDouble('x'))
    .catch((error) => console.log(error.message));
}
// Output: 8
// Output: Not a number

// Run one after another so the output stays in order
task1().then(task2).then(task3);

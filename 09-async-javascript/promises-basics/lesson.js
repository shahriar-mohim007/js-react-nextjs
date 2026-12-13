// Topic: Promises basics (new Promise, states, then, catch, finally)

// Helper: a promise that resolves with 'value' after 'ms' milliseconds
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

// A promise is an object that stands for a value that is not ready yet.
// It is in one of 3 states:
//   pending   - still waiting
//   fulfilled - finished with a value (resolve was called)
//   rejected  - failed with an error (reject was called)

// 1. CREATE A PROMISE
function demo1() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve('Ana'), 10);
  });
  console.log(promise);
  return promise.then((name) => console.log('resolved with ' + name));
}
// Output: Promise { <pending> }
// Output: resolved with Ana

// 2. WATCH THE STATE CHANGE
function demo2() {
  const promise = wait(10, 'hi');
  console.log('right away:', promise);
  return wait(30).then(() => console.log('later:', promise));
}
// Output: right away: Promise { <pending> }
// Output: later: Promise { 'hi' }

// 3. REJECT, THEN / CATCH / FINALLY
function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve('allowed');
    } else {
      reject(new Error('too young'));
    }
  });
}
function demo3() {
  return checkAge(16)
    .then((message) => console.log(message)) // skipped, the promise was rejected
    .catch((error) => console.log('caught: ' + error.message))
    .finally(() => console.log('finally runs either way'));
}
// Output: caught: too young
// Output: finally runs either way

// 4. THE FULFILLED PATH
function demo4() {
  return checkAge(20)
    .then((message) => console.log(message))
    .catch((error) => console.log('caught: ' + error.message))
    .finally(() => console.log('finally runs either way'));
}
// Output: allowed
// Output: finally runs either way

// Run the demos one after another so the output stays in order.
// (Chaining with .then is the next lesson.)
demo1().then(demo2).then(demo3).then(demo4);

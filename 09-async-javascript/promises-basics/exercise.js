// EXERCISE: Promises basics
// Solve the TODOs below. Run with: node 09-async-javascript/promises-basics/exercise.js
// Tip: put each task in a function that returns its promise, so you can run them one by one.

// Helper: a promise that resolves with 'value' after 'ms' milliseconds
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

// TODO 1: Use wait(10, 'Hello promise') and print its value with .then
// Expected output: Hello promise

// TODO 2: Write 'checkStock(count)' that returns a new Promise
// It resolves with 'in stock' when count > 0, otherwise rejects with new Error('out of stock')
// Call checkStock(0). Use .then to print the value, .catch to print error.message,
// and .finally to print 'done'
// Expected output:
// out of stock
// done

// TODO 3: Write 'delayedDouble(n)' that returns a promise
// It rejects with new Error('Not a number') when typeof n !== 'number'
// Otherwise it resolves with n * 2 after 10 ms
// Call it with 4 and then with 'x'. Print the result or error.message
// Expected output:
// 8
// Not a number

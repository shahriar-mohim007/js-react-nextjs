// EXERCISE: The event loop
// Solve the TODOs below. Run with: node 09-async-javascript/the-event-loop/exercise.js
// Tip: put each task in a function and start the next one after waiting 20 ms.

// TODO 1: Write code that, in this order of writing:
//   prints 'A', schedules 'B' with setTimeout (0 ms),
//   schedules 'C' with Promise.resolve().then, prints 'D'
// Expected output:
// A
// D
// C
// B

// TODO 2: PREDICT first, then run it. What does this print?
//
//   console.log('1');
//   setTimeout(() => console.log('2'), 0);
//   Promise.resolve().then(() => console.log('3'));
//   queueMicrotask(() => console.log('4'));
//   console.log('5');
//
// Write your guess here: ______
// Expected output:
// 1
// 5
// 3
// 4
// 2

// TODO 3: Write 'async function run()' that prints 'x', awaits null, then prints 'z'
// Call run(), then print 'y' right after the call
// Expected output:
// x
// y
// z

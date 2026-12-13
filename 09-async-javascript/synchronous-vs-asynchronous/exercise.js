// EXERCISE: Synchronous vs asynchronous code
// Solve the TODOs below. Run with: node 09-async-javascript/synchronous-vs-asynchronous/exercise.js
// Tip: put each task in a function. Start task 2 with setTimeout(task2, 100)
// and task 3 with setTimeout(task3, 200) so the outputs do not mix.

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

// TODO 1: Print 'first', then schedule 'third' with setTimeout (10 ms), then print 'second'
// Expected output:
// first
// second
// third

// TODO 2: Write 'getUserLater(id, callback)' that waits 10 ms (setTimeout)
// then calls callback with the employee that has that id
// Call it with id 2 and print the name. Right after the call, print 'waiting...'
// Expected output:
// waiting...
// Ben

// TODO 3: Schedule a setTimeout with 0 ms that prints 'timer', then print 'sync end'
// Expected output:
// sync end
// timer

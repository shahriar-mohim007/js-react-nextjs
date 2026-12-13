// EXERCISE: Promise combinators
// Solve the TODOs below. Run with: node 09-async-javascript/promise-combinators/exercise.js
// Tip: put each task in a function that returns its promise, then run them one by one.

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

const getUser = (id) =>
  wait(10).then(() => {
    const user = employees.find((employee) => employee.id === id);
    if (!user) {
      throw new Error('User ' + id + ' not found');
    }
    return user;
  });

// TODO 1: Use Promise.all to get users 1, 2 and 3 at once
// Print the names joined with ', '
// Expected output: Ana, Ben, Cara

// TODO 2: Use Promise.allSettled on getUser(1), getUser(99), getUser(2)
// Count the results whose status is 'fulfilled' and print 'Found X of Y'
// Expected output: Found 2 of 3

// TODO 3: Use Promise.race to add a timeout
// Race wait(80, 'slow data') against wait(30).then(() => { throw new Error('Timeout'); })
// Print the value, or error.message if it fails
// Expected output: Timeout

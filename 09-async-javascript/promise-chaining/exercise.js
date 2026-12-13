// EXERCISE: Promise chaining
// Solve the TODOs below. Run with: node 09-async-javascript/promise-chaining/exercise.js
// Tip: put each task in a function that returns its chain, then run them one by one.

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

// TODO 1: Start with wait(10, 5). Chain: double the number, then add 3, then print it
// Expected output: 13

// TODO 2: Chain on getUser(3): take the name, make it upper case, then print it
// Expected output: CARA

// TODO 3: Chain on getUser(99). Add a .then that would print the name (it must be skipped)
// Add a .catch that prints error.message and returns { id: 0, name: 'Guest' }
// Add a last .then that prints 'Hello ' + user.name
// Expected output:
// User 99 not found
// Hello Guest

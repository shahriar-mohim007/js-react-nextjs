// EXERCISE: Error handling in async code
// Solve the TODOs below. Run with: node 09-async-javascript/error-handling-in-async/exercise.js
// Tip: use an 'async function main()' and call main() at the bottom.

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

// TODO 1: Use try / catch / finally with await getUser(99)
// In catch print error.message. In finally print 'done'
// Expected output:
// User 99 not found
// done

// TODO 2: Write 'async function safeGetUser(id)' that returns the user,
// or { id: 0, name: 'Guest' } when getUser fails
// Print the name for id 99
// Expected output: Guest

// TODO 3: Write 'async function printName(id)' that awaits getUser(id) and prints the name
// (Hint: without await it would print undefined)
// Call it with 1
// Expected output: Ana

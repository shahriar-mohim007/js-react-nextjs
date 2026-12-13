// EXERCISE: Summary of async JavaScript
// Solve the TODOs below. Run with: node 09-async-javascript/summary-of-async/exercise.js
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

// TODO 1: Write 'async function getNames(ids)' that gets all users in parallel
// (Promise.all + map) and returns the array of names
// Print getNames([1, 2, 3]) joined with ', '
// Expected output: Ana, Ben, Cara

// TODO 2: Write 'async function loadSafe(ids)' that uses getNames inside try/catch/finally
// Return the names joined with ', ', or 'Failed: ' + error.message
// In finally print 'loadSafe finished'
// Print the result for [1, 99]
// Expected output:
// loadSafe finished
// Failed: User 99 not found

// TODO 3: Write 'async function getWithTimeout(id, ms)' using Promise.race
// between getUser(id) and a promise that rejects with new Error('Timeout') after ms
// Print the name for (1, 80), then print error.message for (1, 5) using try/catch
// Expected output:
// Ana
// Timeout

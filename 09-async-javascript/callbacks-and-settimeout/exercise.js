// EXERCISE: Callbacks, setTimeout and callback hell
// Solve the TODOs below. Run with: node 09-async-javascript/callbacks-and-settimeout/exercise.js
// Tip: put each task in a function and stage them with setTimeout(taskN, 100 * (n - 1)).

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

function getUser(id, callback) {
  setTimeout(() => {
    callback(employees.find((employee) => employee.id === id));
  }, 10);
}

// TODO 1: Write 'sayLater(message, ms)' that prints message after ms milliseconds
// Call sayLater('Hello later', 20)
// Expected output: Hello later

// TODO 2: Use getUser (above) to get user 1, and inside its callback get user 2
// Print both names in one line
// Expected output: Ana then Ben

// TODO 3: Write 'divideLater(a, b, callback)' that waits 10 ms, then calls
// callback(new Error('Cannot divide by zero')) when b is 0, or callback(null, a / b)
// Call it with (10, 0) and (10, 2). In the callback print 'Error: ' + error.message
// or 'Result: ' + result
// Expected output:
// Error: Cannot divide by zero
// Result: 5

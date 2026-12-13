// SOLUTION: Callbacks, setTimeout and callback hell
// Run with: node 09-async-javascript/callbacks-and-settimeout/solution.js

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

function getUser(id, callback) {
  setTimeout(() => {
    callback(employees.find((employee) => employee.id === id));
  }, 10);
}

// TODO 1
function sayLater(message, ms) {
  setTimeout(() => console.log(message), ms);
}
function task1() {
  sayLater('Hello later', 20);
}
// Output: Hello later

// TODO 2
function task2() {
  getUser(1, (first) => {
    getUser(2, (second) => {
      console.log(first.name + ' then ' + second.name);
    });
  });
}
// Output: Ana then Ben

// TODO 3
function divideLater(a, b, callback) {
  setTimeout(() => {
    if (b === 0) {
      callback(new Error('Cannot divide by zero'));
    } else {
      callback(null, a / b);
    }
  }, 10);
}
function task3() {
  const show = (error, result) => {
    console.log(error ? 'Error: ' + error.message : 'Result: ' + result);
  };
  divideLater(10, 0, show);
  divideLater(10, 2, show);
}
// Output: Error: Cannot divide by zero
// Output: Result: 5

// Staged so the outputs do not mix
task1();
setTimeout(task2, 100);
setTimeout(task3, 200);

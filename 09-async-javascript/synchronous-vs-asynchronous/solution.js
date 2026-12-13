// SOLUTION: Synchronous vs asynchronous code
// Run with: node 09-async-javascript/synchronous-vs-asynchronous/solution.js

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

// TODO 1
function task1() {
  console.log('first');
  setTimeout(() => console.log('third'), 10);
  console.log('second');
}
// Output: first
// Output: second
// Output: third

// TODO 2
function getUserLater(id, callback) {
  setTimeout(() => {
    callback(employees.find((employee) => employee.id === id));
  }, 10);
}
function task2() {
  getUserLater(2, (user) => console.log(user.name));
  console.log('waiting...');
}
// Output: waiting...
// Output: Ben

// TODO 3
function task3() {
  setTimeout(() => console.log('timer'), 0);
  console.log('sync end');
}
// Output: sync end
// Output: timer

// Staged so the outputs do not mix
task1();
setTimeout(task2, 100);
setTimeout(task3, 200);

// SOLUTION: Promise chaining
// Run with: node 09-async-javascript/promise-chaining/solution.js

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

// TODO 1
function task1() {
  return wait(10, 5)
    .then((n) => n * 2)
    .then((n) => n + 3)
    .then((n) => console.log(n));
}
// Output: 13

// TODO 2
function task2() {
  return getUser(3)
    .then((user) => user.name)
    .then((name) => name.toUpperCase())
    .then((upper) => console.log(upper));
}
// Output: CARA

// TODO 3
function task3() {
  return getUser(99)
    .then((user) => console.log(user.name)) // skipped
    .catch((error) => {
      console.log(error.message);
      return { id: 0, name: 'Guest' };
    })
    .then((user) => console.log('Hello ' + user.name));
}
// Output: User 99 not found
// Output: Hello Guest

task1().then(task2).then(task3);

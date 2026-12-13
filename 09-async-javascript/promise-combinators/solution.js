// SOLUTION: Promise combinators
// Run with: node 09-async-javascript/promise-combinators/solution.js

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
  return Promise.all([getUser(1), getUser(2), getUser(3)]).then((users) =>
    console.log(users.map((user) => user.name).join(', '))
  );
}
// Output: Ana, Ben, Cara

// TODO 2
function task2() {
  return Promise.allSettled([getUser(1), getUser(99), getUser(2)]).then((results) => {
    const found = results.filter((result) => result.status === 'fulfilled').length;
    console.log('Found ' + found + ' of ' + results.length);
  });
}
// Output: Found 2 of 3

// TODO 3
function task3() {
  const slow = wait(80, 'slow data');
  const timeout = wait(30).then(() => {
    throw new Error('Timeout');
  });
  return Promise.race([slow, timeout])
    .then((value) => console.log(value))
    .catch((error) => console.log(error.message));
}
// Output: Timeout

task1().then(task2).then(task3);

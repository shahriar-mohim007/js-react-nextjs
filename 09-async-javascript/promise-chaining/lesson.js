// Topic: Promise chaining

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

// Fake API: resolves with the employee, rejects when the id does not exist
const getUser = (id) =>
  wait(10).then(() => {
    const user = employees.find((employee) => employee.id === id);
    if (!user) {
      throw new Error('User ' + id + ' not found');
    }
    return user;
  });

// Fake API: the manager is the employee with the previous id
const getManager = (user) =>
  wait(10).then(() => employees.find((employee) => employee.id === user.id - 1));

// Every .then returns a NEW promise, so you can keep chaining.

// 1. RETURN A VALUE: it goes to the next .then
function demo1() {
  return wait(10, 2)
    .then((n) => n * 2)
    .then((n) => n + 1)
    .then((n) => console.log(n));
}
// Output: 5

// 2. RETURN A PROMISE: the chain waits for it
function demo2() {
  return getUser(2)
    .then(getManager)
    .then((manager) => console.log('Manager: ' + manager.name));
}
// Output: Manager: Ana

// 3. AN ERROR SKIPS TO THE NEXT .catch
function demo3() {
  return getUser(99)
    .then((user) => console.log('never printed ' + user.name))
    .then(() => console.log('also skipped'))
    .catch((error) => console.log(error.message));
}
// Output: User 99 not found

// 4. .catch CAN RECOVER, THEN THE CHAIN CONTINUES
function demo4() {
  return getUser(99)
    .catch(() => ({ id: 0, name: 'Guest' }))
    .then((user) => console.log('Hello ' + user.name));
}
// Output: Hello Guest

// COMMON MISTAKE: forgetting to return inside .then
function demo5() {
  return wait(5, 1)
    .then((n) => {
      n * 2; // no return, so the next step gets undefined
    })
    .then((value) => console.log(value));
}
// Output: undefined

demo1().then(demo2).then(demo3).then(demo4).then(demo5);

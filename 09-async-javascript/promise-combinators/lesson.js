// Topic: Promise combinators (all, allSettled, race, any)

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

// A combinator takes an array of promises and returns ONE promise.

// 1. Promise.all - wait for ALL. Fails fast if ANY fails.
function demo1() {
  return Promise.all([getUser(1), getUser(2), getUser(3)])
    .then((users) => console.log(users.map((user) => user.name).join(', ')))
    .then(() => Promise.all([getUser(1), getUser(99)]))
    .catch((error) => console.log('all failed: ' + error.message));
}
// Output: Ana, Ben, Cara
// Output: all failed: User 99 not found

// 2. Promise.allSettled - wait for ALL, never rejects. Tells you what happened to each.
function demo2() {
  return Promise.allSettled([getUser(1), getUser(99)]).then((results) => {
    results.forEach((result) => {
      if (result.status === 'fulfilled') {
        console.log('ok ' + result.value.name);
      } else {
        console.log('failed ' + result.reason.message);
      }
    });
  });
}
// Output: ok Ana
// Output: failed User 99 not found

// 3. Promise.race - the FIRST to settle (success or failure) wins.
function demo3() {
  return Promise.race([wait(80, 'slow'), wait(10, 'fast')]).then((winner) => console.log(winner));
}
// Output: fast

// 4. Promise.any - the first to FULFILL wins. Rejections are ignored.
function demo4() {
  const broken = wait(10).then(() => {
    throw new Error('server down');
  });
  return Promise.any([broken, wait(40, 'backup ok')])
    .then((value) => console.log(value))
    .then(() => Promise.any([broken, getUser(99)]))
    .catch((error) => console.log(error.name + ' with ' + error.errors.length + ' errors'));
}
// Output: backup ok
// Output: AggregateError with 2 errors

demo1().then(demo2).then(demo3).then(demo4);

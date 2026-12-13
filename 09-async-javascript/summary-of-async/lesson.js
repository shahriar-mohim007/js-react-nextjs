// Topic: Summary of async JavaScript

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

// RECAP
// - Sync code blocks. Async code starts work and carries on.
// - Callback: a function passed in, called later. Nesting them = callback hell.
// - Promise: pending -> fulfilled (resolve) or rejected (reject). Use .then/.catch/.finally.
// - Chaining: each .then returns a new promise. Always return. Errors skip to .catch.
// - Combinators: all (every one, fail fast), allSettled (every outcome),
//   race (first to settle), any (first to succeed).
// - async/await: async returns a promise, await pauses that function only.
// - Errors: try/catch around await. Never forget await.
// - Independent work: Promise.all + map. Dependent work: await in order.
// - Event loop: sync code, then microtasks (promises), then timers.

// COMBINED EXAMPLE: load a team safely, in parallel
async function loadTeam(ids) {
  try {
    const users = await Promise.all(ids.map((id) => getUser(id)));
    return users.map((user) => user.name).join(', ');
  } catch (error) {
    return 'Failed: ' + error.message;
  } finally {
    console.log('loadTeam finished');
  }
}

async function main() {
  console.log(await loadTeam([1, 2, 3]));
  console.log(await loadTeam([1, 99]));
}
main();
// Output: loadTeam finished
// Output: Ana, Ben, Cara
// Output: loadTeam finished
// Output: Failed: User 99 not found

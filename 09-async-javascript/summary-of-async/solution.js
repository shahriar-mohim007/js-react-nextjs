// SOLUTION: Summary of async JavaScript
// Run with: node 09-async-javascript/summary-of-async/solution.js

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
async function getNames(ids) {
  const users = await Promise.all(ids.map((id) => getUser(id)));
  return users.map((user) => user.name);
}

// TODO 2
async function loadSafe(ids) {
  try {
    const names = await getNames(ids);
    return names.join(', ');
  } catch (error) {
    return 'Failed: ' + error.message;
  } finally {
    console.log('loadSafe finished');
  }
}

// TODO 3
async function getWithTimeout(id, ms) {
  const timeout = wait(ms).then(() => {
    throw new Error('Timeout');
  });
  return Promise.race([getUser(id), timeout]);
}

async function main() {
  console.log((await getNames([1, 2, 3])).join(', '));
  // Output: Ana, Ben, Cara

  console.log(await loadSafe([1, 99]));
  // Output: loadSafe finished
  // Output: Failed: User 99 not found

  const user = await getWithTimeout(1, 80);
  console.log(user.name);
  // Output: Ana

  try {
    await getWithTimeout(1, 5);
  } catch (error) {
    console.log(error.message);
  }
  // Output: Timeout
}
main();

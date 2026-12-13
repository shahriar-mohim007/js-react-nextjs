// SOLUTION: Error handling in async code
// Run with: node 09-async-javascript/error-handling-in-async/solution.js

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

// TODO 2
async function safeGetUser(id) {
  try {
    return await getUser(id);
  } catch (error) {
    return { id: 0, name: 'Guest' };
  }
}

// TODO 3
async function printName(id) {
  const user = await getUser(id);
  console.log(user.name);
}

async function main() {
  // TODO 1
  try {
    await getUser(99);
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log('done');
  }
  // Output: User 99 not found
  // Output: done

  const guest = await safeGetUser(99);
  console.log(guest.name);
  // Output: Guest

  await printName(1);
  // Output: Ana
}
main();

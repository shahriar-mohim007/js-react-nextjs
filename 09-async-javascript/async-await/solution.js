// SOLUTION: async and await
// Run with: node 09-async-javascript/async-await/solution.js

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

const getManager = (user) =>
  wait(10).then(() => employees.find((employee) => employee.id === user.id - 1));

// TODO 1
async function double(n) {
  return n * 2;
}

// TODO 2
async function showManager(id) {
  const user = await getUser(id);
  const manager = await getManager(user);
  console.log(manager.name);
}

// TODO 3
async function getNames(ids) {
  const names = [];
  for (const id of ids) {
    const user = await getUser(id);
    names.push(user.name);
  }
  return names;
}

async function main() {
  await double(4).then((result) => console.log(result));
  // Output: 8

  await showManager(2);
  // Output: Ana

  const names = await getNames([1, 2, 3]);
  console.log(names.join(', '));
  // Output: Ana, Ben, Cara
}
main();

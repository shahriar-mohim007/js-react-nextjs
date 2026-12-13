// SOLUTION: Sequential vs parallel async work
// Run with: node 09-async-javascript/sequential-vs-parallel/solution.js

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

const getUser = (id) => wait(30).then(() => employees.find((employee) => employee.id === id));

const ids = [1, 2, 3];

// TODO 1
async function getSequential() {
  const users = [];
  for (const id of ids) {
    users.push(await getUser(id));
  }
  return users;
}

// TODO 2
async function getParallel() {
  return Promise.all(ids.map((id) => getUser(id)));
}

async function main() {
  let start = Date.now();
  const first = await getSequential();
  const sequentialMs = Date.now() - start;
  console.log(first.map((user) => user.name).join(', '));
  // Output: Ana, Ben, Cara

  start = Date.now();
  const second = await getParallel();
  const parallelMs = Date.now() - start;
  console.log(second.map((user) => user.name).join(', '));
  // Output: Ana, Ben, Cara

  // TODO 3
  console.log('parallel faster: ' + (parallelMs < sequentialMs));
  // Output: parallel faster: true
}
main();

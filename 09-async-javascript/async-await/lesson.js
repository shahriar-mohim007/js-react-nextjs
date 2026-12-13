// Topic: async and await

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

// 1. AN async FUNCTION ALWAYS RETURNS A PROMISE
async function greet() {
  return 'hi'; // wrapped into a fulfilled promise
}

// 2. await PAUSES THE FUNCTION (not the program) UNTIL THE PROMISE SETTLES
async function showUser(id) {
  const user = await getUser(id); // no .then needed
  console.log(user.name);
}

// 3. THE SAME LOGIC: PROMISE CHAIN vs async/await
function managerNameChain(id) {
  return getUser(id)
    .then(getManager)
    .then((manager) => manager.name);
}
async function managerNameAsync(id) {
  const user = await getUser(id);
  const manager = await getManager(user);
  return manager.name;
}

// await only works inside an async function (in CommonJS files like these).
// 'main' is our async wrapper to run the demos in order.
async function main() {
  const result = greet();
  console.log(result instanceof Promise);
  // Output: true
  console.log(await result);
  // Output: hi

  await showUser(2);
  // Output: Ben

  console.log('chain: ' + (await managerNameChain(3)));
  // Output: chain: Ben
  console.log('async: ' + (await managerNameAsync(3)));
  // Output: async: Ben

  // The rest of the program was never frozen while we waited.
  // In Next.js server components you write: const user = await getUser(id);
}
main();

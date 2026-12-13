// EXERCISE: async and await
// Solve the TODOs below. Run with: node 09-async-javascript/async-await/exercise.js
// Tip: use an 'async function main()' and call main() at the bottom.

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

// TODO 1: Write 'async function double(n)' that returns n * 2
// Print double(4) using .then (not await)
// Expected output: 8

// TODO 2: Rewrite this chain as 'async function showManager(id)' using await:
//   getUser(id).then(getManager).then((manager) => console.log(manager.name));
// Call it with 2
// Expected output: Ana

// TODO 3: Write 'async function getNames(ids)' that awaits getUser(id) for each id
// in a for...of loop and returns an array of names
// Print getNames([1, 2, 3]) joined with ', '
// Expected output: Ana, Ben, Cara

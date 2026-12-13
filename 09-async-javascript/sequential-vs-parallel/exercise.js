// EXERCISE: Sequential vs parallel async work
// Solve the TODOs below. Run with: node 09-async-javascript/sequential-vs-parallel/exercise.js
// Tip: use an 'async function main()' and call main() at the bottom.

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

// Each lookup takes 30 ms
const getUser = (id) => wait(30).then(() => employees.find((employee) => employee.id === id));

const ids = [1, 2, 3];

// TODO 1: Write 'async function getSequential()' that awaits getUser for each id
// inside a for...of loop and returns the array of users
// Print the names joined with ', '
// Expected output: Ana, Ben, Cara

// TODO 2: Write 'async function getParallel()' using Promise.all and ids.map
// Print the names joined with ', '
// Expected output: Ana, Ben, Cara

// TODO 3: Time both with Date.now() and print whether parallel was faster
// Expected output: parallel faster: true

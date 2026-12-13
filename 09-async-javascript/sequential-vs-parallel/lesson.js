// Topic: Sequential vs parallel async work

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

// Each lookup takes 30 ms
const getUser = (id) => wait(30).then(() => employees.find((employee) => employee.id === id));

const ids = [1, 2, 3];

// 1. SEQUENTIAL: await inside a loop. One at a time: 3 x 30 ms = about 90 ms
async function sequential() {
  const users = [];
  for (const id of ids) {
    users.push(await getUser(id));
  }
  return users;
}

// 2. PARALLEL: start all, then wait for all. About 30 ms in total
async function parallel() {
  return Promise.all(ids.map((id) => getUser(id)));
}

async function main() {
  let start = Date.now();
  const first = await sequential();
  const sequentialMs = Date.now() - start;
  console.log(first.map((user) => user.name).join(', '));
  // Output: Ana, Ben, Cara

  start = Date.now();
  const second = await parallel();
  const parallelMs = Date.now() - start;
  console.log(second.map((user) => user.name).join(', '));
  // Output: Ana, Ben, Cara

  // Round to "how many 30 ms waits happened"
  console.log('sequential waits: ' + Math.round(sequentialMs / 30));
  // Output: sequential waits: 3
  console.log('parallel waits: ' + Math.round(parallelMs / 30));
  // Output: parallel waits: 1

  // 3. PITFALL: forEach does not wait for async callbacks
  const names = [];
  ids.forEach(async (id) => {
    const user = await getUser(id);
    names.push(user.name);
  });
  console.log('right after forEach: ' + names.length);
  // Output: right after forEach: 0
  await wait(60);
  console.log('later: ' + names.length);
  // Output: later: 3

  // RULE OF THUMB
  // - Independent work (3 separate users)? Parallel with Promise.all + map.
  // - Each step needs the previous result (user, then manager)? Sequential.
}
main();

// Topic: Error handling in async code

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

// 1. try / catch / finally WORKS WITH await
async function demo1() {
  try {
    const user = await getUser(99); // the rejection becomes a thrown error here
    console.log(user.name);
  } catch (error) {
    console.log('caught: ' + error.message);
  } finally {
    console.log('done');
  }
}
// Output: caught: User 99 not found
// Output: done

// 2. REJECTED PROMISE vs THROWN ERROR
// A normal function throws right away, so try/catch catches it.
// An async function never throws out loud: the error becomes a REJECTED promise.
function plainFail() {
  throw new Error('plain boom');
}
async function asyncFail() {
  throw new Error('async boom');
}
async function demo2() {
  try {
    plainFail();
  } catch (error) {
    console.log('caught: ' + error.message);
  }
  // Without await, try/catch would NOT see this error. Use .catch or await:
  await asyncFail().catch((error) => console.log('caught: ' + error.message));
  try {
    await asyncFail();
  } catch (error) {
    console.log('caught again: ' + error.message);
  }
}
// Output: caught: plain boom
// Output: caught: async boom
// Output: caught again: async boom

// 3. PITFALL: FORGETTING await
async function demo3() {
  const forgot = getUser(1); // no await: this is a promise, not a user
  console.log(forgot.name);
  // Output: undefined
  console.log(typeof forgot.then);
  // Output: function
  const user = await getUser(1);
  console.log(user.name);
  // Output: Ana
  // Worse: with a failing call and no await, try/catch is skipped
  // and you get an unhandled rejection that can crash Node.
}

// 4. A FALLBACK VALUE WITH .catch
async function demo4() {
  const user = await getUser(99).catch(() => null);
  console.log(user);
  // Output: null
}

async function main() {
  await demo1();
  await demo2();
  await demo3();
  await demo4();
}
main();

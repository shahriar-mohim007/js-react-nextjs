// Topic: Synchronous vs asynchronous code

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

// 1. SYNCHRONOUS = ONE LINE AT A TIME
// Each line must finish before the next one starts.
console.log('A');
console.log('B');
console.log('C');
// Output: A
// Output: B
// Output: C

// 2. BLOCKING = THE WHOLE PROGRAM WAITS
// A busy loop freezes everything, just like a slow data request would.
function blockFor(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // do nothing, just burn time
  }
}
console.log('before block');
blockFor(50);
console.log('after block');
// Output: before block
// Output: after block

// 3. NON-BLOCKING = START THE WORK, KEEP GOING
// The fake "server" answers after 10 ms. Meanwhile the program carries on.
function getUser(id, callback) {
  setTimeout(() => {
    callback(employees.find((employee) => employee.id === id));
  }, 10);
}
console.log('asking for user 1');
getUser(1, (user) => console.log('got ' + user.name));
console.log('page is still alive');
// Output: asking for user 1
// Output: page is still alive
// Output: got Ana

// WHY IT MATTERS
// Real data (database, API) takes time. If we blocked while waiting,
// the whole app would freeze. In React / Next.js, server components
// and server actions wait for data with async/await (coming soon).

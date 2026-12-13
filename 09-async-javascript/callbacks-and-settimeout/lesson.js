// Topic: Callbacks, setTimeout and callback hell

const employees = [{ id: 1, name: 'Ana' }, { id: 2, name: 'Ben' }, { id: 3, name: 'Cara' }];

// 1. A CALLBACK IS A FUNCTION YOU PASS TO ANOTHER FUNCTION
// The other function decides when to call it.
function repeat(times, callback) {
  for (let i = 1; i <= times; i++) {
    callback(i);
  }
}
repeat(3, (n) => console.log('call ' + n));
// Output: call 1
// Output: call 2
// Output: call 3

// 2. setTimeout(callback, ms) CALLS YOUR FUNCTION LATER
console.log('one');
setTimeout(() => console.log('three (after 20 ms)'), 20);
console.log('two');
// Output: one
// Output: two
// Output: three (after 20 ms)

// 3. CALLBACK HELL
// Fake API. Error-first style: callback(error, result).
function getUser(id, callback) {
  setTimeout(() => {
    const user = employees.find((employee) => employee.id === id);
    callback(user ? null : new Error('User ' + id + ' not found'), user);
  }, 10);
}

// Each step needs the result of the one before, so we nest 3 levels deep.
// Started late (100 ms) so it does not mix with section 2.
setTimeout(() => {
  getUser(1, (error1, first) => {
    getUser(2, (error2, second) => {
      getUser(3, (error3, third) => {
        console.log(first.name + ', ' + second.name + ', ' + third.name);
      });
    });
  });
}, 100);
// Output: Ana, Ben, Cara

// WHY CALLBACK HELL IS A PROBLEM
// - The code drifts right, forming a "pyramid of doom"
// - Error handling must be repeated at every level
// - Hard to read, hard to change, easy to break
// Promises (next lessons) flatten this.

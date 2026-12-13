// Topic: Garbage collection - JavaScript frees unused memory for you

// 1. THE IDEA
// Objects live in memory. When nothing can reach an object any more,
// JavaScript deletes it automatically. You never free memory yourself.

// 2. MAKING AN OBJECT UNREACHABLE
let dog = { name: 'Buddy' };
console.log(dog.name);
// Output: Buddy
dog = null; // nothing points at the old object now, so it can be collected
console.log(dog);
// Output: null

// 3. LOCAL OBJECTS DISAPPEAR WHEN A FUNCTION ENDS
function makeTemp() {
  const temp = { name: 'Marley' };
  return temp.name;
}
console.log(makeTemp());
// Output: Marley
// temp is gone after the call, so its object can be collected.

// 4. YOU CANNOT CONTROL WHEN IT RUNS
// The collector runs on its own schedule. Just avoid keeping references you do not need.

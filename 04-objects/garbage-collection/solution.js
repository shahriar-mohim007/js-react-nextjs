// SOLUTION: Garbage Collection

// SOLUTION 1 (extra)
let dog = { name: 'Buddy' };
dog = null;
console.log(dog);
// Output: null

// SOLUTION 2 (extra)
// JavaScript's garbage collector frees the old object automatically,
// because nothing points at it any more.

// SOLUTION 3 (extra)
function makeTemp() {
  const temp = { name: 'Marley' };
  return temp.name;
}
makeTemp();
console.log(typeof temp);
// Output: undefined

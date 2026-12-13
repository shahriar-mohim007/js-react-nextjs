// Topic: Functions are objects - name, length, call and apply

// 1. FUNCTIONS HAVE PROPERTIES
function add(a, b) {
  return a + b;
}
console.log(add.name);
console.log(add.length); // number of declared parameters
// Output:
// add
// 2

// 2. FUNCTIONS ARE BUILT BY THE Function CONSTRUCTOR
console.log(typeof add, add.constructor === Function);
// Output: function true

// 3. call AND apply RUN A FUNCTION
console.log(add.call(null, 1, 2));
console.log(add.apply(null, [1, 2]));
// Output:
// 3
// 3

// 4. call CAN SET this
const dog = { name: 'Buddy' };
function describe() {
  return 'My name is ' + this.name;
}
console.log(describe.call(dog));
// Output: My name is Buddy

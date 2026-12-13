// Types of Functions: Task-performing vs value-calculating

// TYPE 1: FUNCTION THAT PERFORMS A TASK (no return)
function printBorder() {
  console.log('*'.repeat(20));
}
printBorder();
printBorder();
// Output: ********************
// Output: ********************

// TYPE 2: FUNCTION THAT CALCULATES A VALUE (returns something)
function calculateTotal(price, tax) {
  return price + tax;
}
const total = calculateTotal(100, 15);
console.log(total);
// Output: 115

// TYPE 3: COMPARISON - Task function (side effects)
function logUser(name, age) {
  console.log('User: ' + name);
  console.log('Age: ' + age);
  // No return value
}
logUser('Alice', 25);
// Output: User: Alice
// Output: Age: 25

// TYPE 4: COMPARISON - Value function (pure calculation)
function getUser(name, age) {
  return {
    name: name,
    age: age,
    displayInfo: function() {
      return name + ' is ' + age + ' years old';
    }
  };
}
const user = getUser('Bob', 30);
console.log(user.displayInfo());
// Output: Bob is 30 years old

// TYPE 5: COMBINE BOTH - Calculate AND perform task
function sumAndLog(a, b) {
  const result = a + b;
  console.log('Sum of ' + a + ' and ' + b + ' is ' + result);
  return result; // Also return the value
}
const sum = sumAndLog(10, 5);
console.log('Value returned: ' + sum);
// Output: Sum of 10 and 5 is 15
// Output: Value returned: 15

// BEST PRACTICE: Separate these concerns
// - Task-performing functions: print, save, send
// - Value-calculating functions: compute, transform, combine

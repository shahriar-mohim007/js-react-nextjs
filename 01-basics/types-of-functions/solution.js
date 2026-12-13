// SOLUTION: Types of Functions

// SOLUTION 1: Task function (prints, no return)
function welcomeUser(name) {
  console.log('Welcome, ' + name + '!');
}
welcomeUser('Alice');
// Output: Welcome, Alice!

// SOLUTION 2: Value function (returns result)
function applyDiscount(price, discountPercent) {
  const discount = price * (discountPercent / 100);
  return price - discount;
}
console.log(applyDiscount(100, 20));
// Output: 80

// SOLUTION 3: Identify types
// function printList(arr) { ... } → TASK (prints to console)
// function getMax(a, b) { return ... } → VALUE (returns a value)

// SOLUTION 4: Function that does both
function calculateAndShowAverage(a, b) {
  const average = (a + b) / 2;
  console.log('Average of ' + a + ' and ' + b + ' is ' + average);
  return average;
}
const result = calculateAndShowAverage(10, 20);
console.log(result);
// Output: Average of 10 and 20 is 15
// Output: 15

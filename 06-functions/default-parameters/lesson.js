// Topic: Default parameters

// 1. WITHOUT DEFAULTS, MISSING ARGUMENTS ARE undefined
function hello(name) {
  return `Hello, ${name}`;
}
console.log(hello());
// Output: Hello, undefined

// 2. DEFAULT VALUE USED WHEN THE ARGUMENT IS MISSING
function hi(name = 'friend') {
  return `Hi, ${name}`;
}
console.log(hi());
console.log(hi('Sam'));
// Output: Hi, friend
// Output: Hi, Sam

// 3. SIMPLE INTEREST: principal * rate / 100 * years
function interest(principal, rate = 3.5, years = 5) {
  return (principal * rate) / 100 * years;
}
console.log(interest(10000));
console.log(interest(10000, 4, 10));
// Output: 1750
// Output: 4000

// 4. PASS undefined TO SKIP A MIDDLE PARAMETER
console.log(interest(10000, undefined, 10));
// Output: 3500

// Tip: put parameters with defaults last.

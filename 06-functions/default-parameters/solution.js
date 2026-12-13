// SOLUTION: Default parameters

// SOLUTION 1: greet with a default name
function greet(name = 'friend') {
  return `Hello, ${name}`;
}
console.log(greet());
console.log(greet('Sam'));
// Output:
// Hello, friend
// Hello, Sam

// SOLUTION 2: power with a default exponent
function power(base, exponent = 2) {
  return base ** exponent;
}
console.log(power(3));
console.log(power(2, 3));
// Output:
// 9
// 8

// SOLUTION 3: interest with defaults
function interest(principal, rate = 3.5, years = 5) {
  return (principal * rate) / 100 * years;
}
console.log(interest(10000));
console.log(interest(10000, 4, 10));
// Output:
// 1750
// 4000

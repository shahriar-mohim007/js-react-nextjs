// Topic: If-else statements: run code only when a condition is true

// 1. IF / ELSE
// 'if' runs its block when the condition is true. Otherwise 'else' runs.
const hour = 9;
if (hour >= 6 && hour < 12) {
  console.log('Good morning');
} else {
  console.log('Good day');
}
// Output: Good morning

// 2. ELSE IF CHAIN
// Conditions are checked top to bottom. The first true one wins, the rest are skipped.
const time = 15;
if (time >= 6 && time < 12) {
  console.log('Good morning');
} else if (time >= 12 && time < 18) {
  console.log('Good afternoon');
} else {
  console.log('Good evening');
}
// Output: Good afternoon

// 3. SINGLE STATEMENT WITHOUT BRACES
// Allowed, but braces are safer and easier to read.
const age = 20;
if (age >= 18) console.log('Adult');
// Output: Adult

// 4. TRUTHY / FALSY CONDITIONS
// The condition does not have to be a boolean. '' (empty string) is falsy.
const userName = '';
if (userName) {
  console.log('Hello ' + userName);
} else {
  console.log('Name is empty');
}
// Output: Name is empty

// SOLUTION: If-else statements

// SOLUTION 1: Hot or Cool
const temperature = 30;
if (temperature > 25) {
  console.log('Hot');
} else {
  console.log('Cool');
}
// Output: Hot

// SOLUTION 2: Grade with else-if chain
const score = 72;
if (score >= 90) {
  console.log('A');
} else if (score >= 80) {
  console.log('B');
} else if (score >= 70) {
  console.log('C');
} else {
  console.log('F');
}
// Output: C

// SOLUTION 3: Logged in check
const isLoggedIn = false;
if (isLoggedIn) {
  console.log('Welcome back');
} else {
  console.log('Please log in');
}
// Output: Please log in

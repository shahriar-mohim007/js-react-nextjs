// SOLUTION: Functions

// SOLUTION 1: Multiply function
function multiply(a, b) {
  return a * b;
}
console.log(multiply(4, 5));
// Output: 20

// SOLUTION 2: Get user info
function getUserInfo(name, age) {
  return name + ' is ' + age + ' years old';
}
console.log(getUserInfo('John', 30));
// Output: John is 30 years old

// SOLUTION 3: Print stars
function printStars(count) {
  let stars = '';
  for (let i = 0; i < count; i++) {
    stars += '*';
  }
  console.log(stars);
}
printStars(5);
// Output: *****

// SOLUTION 4: Calculate age
function calculateAge(birthYear) {
  return 2024 - birthYear;
}
console.log(calculateAge(1990));
// Output: 34

// SOLUTION 5: Function with default parameter
function say(message = 'Hello') {
  console.log(message);
}
say();
say('Hi there');
// Output: Hello
// Output: Hi there

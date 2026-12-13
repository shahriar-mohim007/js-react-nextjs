// SOLUTION: Logical Operators with Non-booleans

// SOLUTION 1: Boolean()
console.log(Boolean(''), Boolean('false'));
// Output: false true

// SOLUTION 2: default with ||
const userName = '';
console.log(userName || 'Guest');
// Output: Guest

// SOLUTION 3: default from a missing property
const course = { name: 'JavaScript for beginners' };
console.log(course.duration || '1 hour');
// Output: 1 hour

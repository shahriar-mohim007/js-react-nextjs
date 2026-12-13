// SOLUTION: For-in loops

const course = { name: 'JavaScript for beginners', duration: '3 hours' };

// SOLUTION 1: Keys
for (const key in course) {
  console.log(key);
}
// Output:
// name
// duration

// SOLUTION 2: Keys and values
for (const key in course) {
  console.log(`${key}: ${course[key]}`);
}
// Output:
// name: JavaScript for beginners
// duration: 3 hours

// SOLUTION 3: Array indexes and values
const letters = ['a', 'b', 'c'];
for (const index in letters) {
  console.log(`${index}: ${letters[index]}`);
}
// Output:
// 0: a
// 1: b
// 2: c

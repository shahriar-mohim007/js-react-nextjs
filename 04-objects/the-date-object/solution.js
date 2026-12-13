// SOLUTION: The Date Object

// SOLUTION 1
const date = new Date(2024, 11, 25);
console.log(date.getFullYear(), date.getMonth(), date.getDate());
// Output: 2024 11 25

// SOLUTION 2
date.setFullYear(2025);
console.log(date.getFullYear());
// Output: 2025

// SOLUTION 3 (extra)
console.log(new Date('2024-12-25T00:00:00Z').toISOString());
// Output: 2024-12-25T00:00:00.000Z

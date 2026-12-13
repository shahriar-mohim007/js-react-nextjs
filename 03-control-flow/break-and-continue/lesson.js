// Topic: Break and continue: exit a loop early or skip one round

// - break: leave the loop completely
// - continue: skip the rest of this round and go to the next one

// 1. BREAK: STOP AT THE FIRST EVEN NUMBER
const numbers = [1, 3, 4, 5, 6];
for (const number of numbers) {
  if (number % 2 === 0) {
    console.log('First even:', number);
    break;
  }
}
// Output: First even: 4

// 2. CONTINUE: SKIP ONE VALUE
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue; // skip 3
  }
  console.log(i);
}
// Output:
// 1
// 2
// 4
// 5

// 3. BREAK TO SEARCH AN ARRAY OF OBJECTS
const employees = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Ben' },
  { id: 3, name: 'Cara' },
];
for (const employee of employees) {
  if (employee.id === 2) {
    console.log('Found:', employee.name);
    break;
  }
}
// Output: Found: Ben

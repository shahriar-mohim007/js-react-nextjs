// SOLUTION: Destructuring Function Parameters

// SOLUTION 1
function describeDog({ name, breed }) {
  return `${name} (${breed})`;
}
console.log(describeDog({ name: 'Buddy', breed: 'Golden Retriever' }));
// Output: Buddy (Golden Retriever)

// SOLUTION 2
function stats(numbers) {
  const sum = numbers.reduce((total, n) => total + n, 0);
  return [sum, sum / numbers.length];
}
const [sum, average] = stats([1, 2, 3, 4]);
console.log(sum, average);
// Output: 10 2.5

// SOLUTION 3
function Button({ label, disabled = false }) {
  return `${label} disabled=${disabled}`;
}
console.log(Button({ label: 'Save' }));
// Output: Save disabled=false

// SOLUTION: The rest operator

// SOLUTION 1: sum(...items)
function sum(...items) {
  let total = 0;
  for (const item of items) {
    total += item;
  }
  return total;
}
console.log(sum(1, 2, 3, 4));
// Output: 10

// SOLUTION 2: tag(label, ...values)
function tag(label, ...values) {
  return `${label}: ${values.join(', ')}`;
}
console.log(tag('nums', 1, 2, 3));
// Output: nums: 1, 2, 3

// SOLUTION 3: biggest(...numbers)
function biggest(...numbers) {
  return Math.max(...numbers);
}
console.log(biggest(3, 9, 4));
// Output: 9

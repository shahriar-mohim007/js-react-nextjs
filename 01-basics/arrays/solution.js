// SOLUTION: Arrays

// SOLUTION 1: Number array and access elements
const numbers = [10, 20, 30, 40, 50];
console.log(numbers);
console.log(numbers[0]);           // first
console.log(numbers[2]);           // middle
console.log(numbers[numbers.length - 1]); // last
// Output: [ 10, 20, 30, 40, 50 ]
// Output: 10
// Output: 30
// Output: 50

// SOLUTION 2: Food array and modify
const foods = ['pizza', 'burger', 'pasta'];
foods[1] = 'tacos';
console.log(foods);
// Output: [ 'pizza', 'tacos', 'pasta' ]

// SOLUTION 3: Mixed types array
const mixed = [42, 'hello', true, { city: 'NYC' }];
console.log(mixed[0]);
console.log(mixed[1]);
console.log(mixed[2]);
console.log(mixed[3]);
// Output: 42
// Output: hello
// Output: true
// Output: { city: 'NYC' }

// SOLUTION 4: Loop through array
const fruits = ['apple', 'banana', 'cherry'];
for (let i = 0; i < fruits.length; i++) {
  console.log('Index ' + i + ': ' + fruits[i]);
}
// Output: Index 0: apple
// Output: Index 1: banana
// Output: Index 2: cherry

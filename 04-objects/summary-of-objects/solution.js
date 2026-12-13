// SOLUTION: Summary of Objects

// SOLUTION 1
function Dog(name, breed, age, weightInPounds) {
  this.name = name;
  this.breed = breed;
  this.age = age;
  this.weightInPounds = weightInPounds;
}
const marley = new Dog('Marley', 'Chocolate Lab', 3, 60);
console.log(marley.breed);
// Output: Chocolate Lab

// SOLUTION 2
const older = { ...marley, age: 4 };
console.log(marley.age, older.age);
// Output: 3 4

// SOLUTION 3 (extra)
for (const key in marley) {
  console.log(key);
}
// Output:
// name
// breed
// age
// weightInPounds

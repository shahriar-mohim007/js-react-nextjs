// Objects: Groups of related data and functions

// 1. CREATE AN OBJECT WITH CURLY BRACES
const person = {
  name: 'Alice',
  age: 25,
  city: 'New York'
};
console.log(person);
// Output: { name: 'Alice', age: 25, city: 'New York' }

// 2. ACCESS PROPERTIES WITH DOT NOTATION
console.log(person.name);
console.log(person.age);
console.log(person.city);
// Output: Alice
// Output: 25
// Output: New York

// 3. ACCESS PROPERTIES WITH BRACKET NOTATION
console.log(person['name']);
console.log(person['age']);
// Output: Alice
// Output: 25

// 4. MODIFY PROPERTIES
person.age = 26;
person.city = 'Los Angeles';
console.log(person);
// Output: { name: 'Alice', age: 26, city: 'Los Angeles' }

// 5. ADD NEW PROPERTIES
person.email = 'alice@example.com';
console.log(person);
// Output: { name: 'Alice', age: 26, city: 'Los Angeles', email: 'alice@example.com' }

// 6. OBJECTS WITH METHODS (FUNCTIONS INSIDE OBJECTS)
const dog = {
  name: 'Buddy',
  breed: 'Golden Retriever',
  age: 3,
  bark: function() {
    console.log(this.name + ' says: Woof!');
  }
};
dog.bark();
// Output: Buddy says: Woof!

// 7. DOT VS BRACKET NOTATION
const key = 'name';
console.log(person[key]); // Use bracket when key is dynamic
console.log(person.name); // Use dot for static property names
// Output: Alice
// Output: Alice

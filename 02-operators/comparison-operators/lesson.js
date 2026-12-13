// Topic: Comparison Operators - > >= < <= with numbers and strings

// 1. NUMBERS
console.log(5 > 3, 5 >= 5, 5 < 3, 5 <= 4);
// Output: true true false false

// 2. WITH OBJECT PROPERTIES (the dog)
const dog = { name: 'Marley', breed: 'chocolate lab', age: 3, weight: 60 };
console.log(dog.age >= 3);
// Output: true
console.log(dog.weight > 70);
// Output: false

// 3. STRINGS ARE COMPARED LETTER BY LETTER (dictionary order)
console.log('apple' < 'banana');
// Output: true
console.log('Z' < 'a'); // uppercase letters come before lowercase
// Output: true
console.log('10' < '9'); // compared as text, '1' comes before '9'
// Output: true

// 4. A STRING VS A NUMBER: the string becomes a number
console.log('10' > 9);
// Output: true

// Tip: == and != are covered in the next lesson (Equality Operators).

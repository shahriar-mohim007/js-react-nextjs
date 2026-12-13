// Topic: Logical Operators - && (and), || (or), ! (not) with booleans

// 1. AND (&&): true only if BOTH sides are true
console.log(true && true, true && false);
// Output: true false

// 2. OR (||): true if AT LEAST ONE side is true
console.log(false || true, false || false);
// Output: true false

// 3. NOT (!): flips true and false
console.log(!true, !false);
// Output: false true

// 4. COMBINING CONDITIONS
const age = 25;
const hasId = true;
console.log(age >= 18 && hasId);
// Output: true

// 5. WITH THE DOG
const dog = { name: 'Marley', age: 3, weight: 60 };
console.log(dog.age < 1 || dog.weight > 50);
// Output: true
console.log(!(dog.weight > 50));
// Output: false

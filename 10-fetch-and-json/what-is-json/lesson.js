// Topic: What is JSON (text format for data) and JSON.stringify / JSON.parse

// 1. JSON IS TEXT, A JS OBJECT IS A VALUE IN MEMORY
// stringify: object -> JSON text
const dog = { name: 'Rex', age: 3, good: true };
const text = JSON.stringify(dog);
console.log(text);
// Output: {"name":"Rex","age":3,"good":true}
console.log(typeof dog, typeof text);
// Output: object string

// 2. PRETTY PRINT
// 3rd argument = spaces per indent level. 2nd (null) means "keep everything".
console.log(JSON.stringify(dog, null, 2));
// Output:
// {
//   "name": "Rex",
//   "age": 3,
//   "good": true
// }

// 3. PARSE: JSON text -> object
const user = JSON.parse('{"id":1,"name":"Alice","tags":["a","b"]}');
console.log(user.name, user.tags.length);
// Output: Alice 2

// 4. JSON RULES (stricter than JS objects)
// - keys MUST be in double quotes: {"name": "Rex"}
// - strings use double quotes only (no single quotes)
// - allowed values: string, number, boolean, null, array, object
// - NOT allowed: functions, undefined, comments, trailing commas
console.log(JSON.stringify([1, 'two', null, true]));
// Output: [1,"two",null,true]

// EXERCISE: JSON pitfalls
// Solve the TODOs below. Run with: node 10-fetch-and-json/json-pitfalls/exercise.js

// TODO 1: Write 'safeParse(text)' that returns the parsed value, or null if the text is invalid JSON
// Print safeParse('{"a":1}') and safeParse('oops')
// Expected output:
// { a: 1 }
// null

// TODO 2: Stringify this object and print the result (notice what disappears)
const profile = { name: 'Bob', nick: undefined, greet() {} };
// Expected output: {"name":"Bob"}

// TODO 3: Make a deep copy of 'settings' with a JSON round-trip
// Push 3 onto the copy's sizes, then print the ORIGINAL sizes length
const settings = { theme: 'dark', sizes: [1, 2] };
// Expected output: 2

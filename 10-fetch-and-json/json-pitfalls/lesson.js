// Topic: JSON pitfalls (invalid JSON, Dates, dropped values, deep copy)

// 1. INVALID JSON THROWS
// Single quotes and unquoted keys are not valid JSON.
try {
  JSON.parse("{name: 'Alice'}");
} catch (error) {
  console.log(error.name);
}
// Output: SyntaxError

// 2. DATES BECOME STRINGS
const event = { title: 'Game', when: new Date('2024-01-01T00:00:00Z') };
const back = JSON.parse(JSON.stringify(event));
console.log(back.when, typeof back.when);
// Output: 2024-01-01T00:00:00.000Z string

// 3. undefined AND FUNCTIONS ARE DROPPED
const messy = { a: 1, b: undefined, c: () => 1, d: null };
console.log(JSON.stringify(messy));
// Output: {"a":1,"d":null}
console.log(JSON.stringify([undefined, () => 1]));
// Output: [null,null]

// 4. DEEP COPY VIA JSON ROUND-TRIP
const original = { name: 'Alice', tags: ['x'] };
const copy = JSON.parse(JSON.stringify(original));
copy.tags.push('y');
console.log(original.tags, copy.tags);
// Output: [ 'x' ] [ 'x', 'y' ]
// Limits: Dates turn into strings, undefined/functions vanish.
// Modern alternative that keeps Dates: structuredClone(original)
console.log(structuredClone(event).when instanceof Date);
// Output: true

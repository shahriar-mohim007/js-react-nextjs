// SOLUTION: JSON pitfalls

// SOLUTION 1: safeParse
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
}
console.log(safeParse('{"a":1}'));
console.log(safeParse('oops'));
// Output:
// { a: 1 }
// null

// SOLUTION 2: undefined and functions are dropped
const profile = { name: 'Bob', nick: undefined, greet() {} };
console.log(JSON.stringify(profile));
// Output: {"name":"Bob"}

// SOLUTION 3: deep copy
const settings = { theme: 'dark', sizes: [1, 2] };
const copy = JSON.parse(JSON.stringify(settings));
copy.sizes.push(3);
console.log(settings.sizes.length);
// Output: 2

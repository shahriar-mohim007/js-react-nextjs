// Topic: Logical Operators with Non-booleans - truthy/falsy, short-circuit, defaults

// 1. FALSY VALUES: undefined, null, 0, '', NaN, false. Everything else is truthy.
console.log(Boolean(undefined), Boolean(null), Boolean(0), Boolean(''), Boolean(NaN));
// Output: false false false false false
console.log(Boolean('0'), Boolean([]), Boolean({}), Boolean('hi'));
// Output: true true true true

// 2. || RETURNS THE FIRST TRUTHY VALUE (or the last value)
console.log('Alice' || 'Guest');
// Output: Alice
console.log('' || 'Guest');
// Output: Guest

// 3. && RETURNS THE FIRST FALSY VALUE (or the last value)
console.log(null && 'x');
// Output: null
console.log(1 && 'yes');
// Output: yes

// 4. DEFAULT VALUES WITH ||
const course = { name: 'JavaScript for beginners', duration: '3 hours' };
const title = course.title || 'Untitled';
console.log(title);
// Output: Untitled

// 5. SHORT-CIRCUIT: the right side is skipped when the left decides it
let calls = 0;
true || calls++;
console.log(calls);
// Output: 0

// Gotcha: 0 || 10 gives 10, even if 0 was a real value.

// Topic: Reading compiler errors
// Every error has: a CODE (TS2322), a MESSAGE, and a LOCATION (file:line:column).
// Read the message from the end: it names the two types that clash.
// Each repro below sits under // @ts-expect-error, so tsc proves the error is real.
// The bad lines are harmless at runtime: Node just strips the types.

// 1. TS2322: Type 'string' is not assignable to type 'number'.
// How to read it: the box (variable) wants a number, you put a string in it.
// @ts-expect-error TS2322 not assignable
const count: number = 'five';
console.log(count);
// Output: five

// 2. TS2339: Property 'city' does not exist on type '{ name: string; }'.
// How to read it: you asked for a field the type never declared. Often a typo.
const team = { name: 'Leafs' };
// @ts-expect-error TS2339 property does not exist
console.log(team.city);
// Output: undefined

// 3. TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
// How to read it: the function wants one type, the call passes another.
function double(n: number): number {
  return n * 2;
}
// @ts-expect-error TS2345 argument type
console.log(double('4'));
// Output: 8

// 4. TS18048: 'first' is possibly 'undefined'.
// How to read it: the value might be missing. Check it (if, ?.) before use.
const names = ['Ana', 'Ben'];
const first = names.find((name) => name.startsWith('A'));
// @ts-expect-error TS18048 possibly undefined
console.log(first.length);
// Output: 3

// 5. TS7006: Parameter 'text' implicitly has an 'any' type.
// How to read it: strict mode wants every parameter typed. Write (text: string).
// @ts-expect-error TS7006 implicit any
function shout(text) {
  return text.toUpperCase();
}
console.log(shout('hey'));
// Output: HEY

// 6. TS2304: Cannot find name 'teamName'.
// How to read it: the name was never declared or imported. Typo, or a missing import.
// @ts-expect-error TS2304 cannot find name
console.log(typeof teamName);
// Output: undefined

// TIP: fix the FIRST error in a file first. Later errors are often side effects.

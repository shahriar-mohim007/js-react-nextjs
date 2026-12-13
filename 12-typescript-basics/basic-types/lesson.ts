// Topic: Basic types - string, number, boolean, null, undefined

// 1. THE FIVE EVERYDAY TYPES (same primitives as the JS course)
const name: string = 'Rex';
const age: number = 3.5; // one type for whole numbers and decimals
const isGoodBoy: boolean = true;
const owner: null = null; // "nothing, on purpose"
const nickname: undefined = undefined; // "not set"
console.log(name, age, isGoodBoy, owner, nickname);
// Output: Rex 3.5 true null undefined

// 2. TYPES ARE CHECKED AT COMPILE TIME
let weight: number = 60;
// @ts-expect-error a boolean cannot go into a number
weight = true;
console.log(typeof weight);
// Output: boolean
// Types are erased, so JS saw no problem. Only tsc could warn you.

// 3. typeof AT RUNTIME vs typeof IN A TYPE
// In a normal expression, typeof is the JS operator: it returns a string, at runtime.
console.log(typeof name, typeof age, typeof isGoodBoy);
// Output: string number boolean
console.log(typeof null);
// Output: object
// In a type position, typeof copies the type of an existing variable (compile time only).
const breed = 'Labrador';
let anotherBreed: typeof breed = 'Labrador'; // type is exactly 'Labrador'
let sameKindAsName: typeof name = 'Marley'; // type is string
console.log(anotherBreed, sameKindAsName);
// Output: Labrador Marley

// 4. null AND undefined ARE NOT "ANYTHING" UNDER strict
// @ts-expect-error null is not a number
const missing: number = null;
console.log(missing);
// Output: null

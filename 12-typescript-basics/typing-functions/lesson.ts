// Topic: Typing functions - types for parameters and return values

// 1. PARAMETER AND RETURN TYPES
function add(a: number, b: number): number {
  return a + b;
}
console.log(add(2, 3));
// Output: 5
// @ts-expect-error '2' is a string, not a number
console.log(add(1, '2'));
// Output: 12
// At runtime JS glued the values into '12'. tsc would have warned you first.

// 2. void = THE FUNCTION RETURNS NOTHING USEFUL
function logDog(name: string): void {
  console.log(`Dog: ${name}`);
}
logDog('Rex');
// Output: Dog: Rex

// 3. OPTIONAL AND DEFAULT PARAMETERS
function greet(name?: string): string {
  return name === undefined ? 'Hello, friend' : `Hello, ${name}`;
}
console.log(greet(), '|', greet('Sam'));
// Output: Hello, friend | Hello, Sam

const power = (base: number, exponent: number = 2): number => base ** exponent;
console.log(power(3), power(2, 3));
// Output: 9 8

// 4. FUNCTION TYPES AND TYPED CALLBACKS
type NumberFn = (n: number) => number; // "takes a number, returns a number"
const double: NumberFn = n => n * 2; // n is inferred as number
const square = (n: number): number => n * n;

function applyTo(numbers: number[], fn: (n: number) => number): number[] {
  return numbers.map(fn);
}
console.log(applyTo([1, 2, 3], double), applyTo([1, 2, 3], square));
// Output: [ 2, 4, 6 ] [ 1, 4, 9 ]
// @ts-expect-error the callback must return a number, not a string
console.log(applyTo([1], n => String(n)));
// Output: [ '1' ]

// 5. REST PARAMETERS ARE ARRAYS
function sum(...items: number[]): number {
  return items.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3));
// Output: 6

// Topic: any, unknown, never - the escape hatch, the safe box, and "impossible"

// 1. any TURNS THE CHECKER OFF - AVOID IT
// With 'any', TS lets you do anything, even things that crash later.
const risky: any = 'Rex';
console.log(risky.toUpperCase());
// Output: REX
// This also compiles, but would crash at runtime (a string has no toFixed):
// risky.toFixed(2);

// 2. unknown = "could be anything, check before use" (the safe version of any)
const value: unknown = 'hello';
// @ts-expect-error cannot use .length until we know it is a string
console.log(value.length);
// Output: 5

// 3. NARROWING: PROVE THE TYPE WITH AN if, THEN USE IT
// Narrowing = TS notices your check and treats the value as the checked type inside the if.
function describe(input: unknown): string {
  if (typeof input === 'string') {
    return input.toUpperCase();
  }
  if (typeof input === 'number') {
    return input.toFixed(1);
  }
  return 'something else';
}
console.log(describe('rex'), describe(3), describe(true));
// Output: REX 3.0 something else

// JSON.parse returns any. Put it in unknown and check it.
const data: unknown = JSON.parse('{"name":"Rex"}');
console.log(typeof data);
// Output: object

// 4. never = A VALUE THAT CAN NEVER EXIST
// A function that always throws never returns, so its return type is never.
function fail(message: string): never {
  throw new Error(message);
}
try {
  fail('boom');
} catch (error) {
  // In strict mode 'error' is unknown, so narrow it first.
  if (error instanceof Error) {
    console.log(error.message);
  }
}
// Output: boom

// never also powers "did I handle every case?" checks.
function act(light: 'red' | 'green'): string {
  switch (light) {
    case 'red':
      return 'stop';
    case 'green':
      return 'go';
    default: {
      const unreachable: never = light; // error here if a new light is added but not handled
      return unreachable;
    }
  }
}
console.log(act('red'), act('green'));
// Output: stop go

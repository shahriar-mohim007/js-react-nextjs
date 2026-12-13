// SOLUTION: any, unknown, never

// TODO 1
function shout(input: unknown): string {
  return typeof input === 'string' ? input.toUpperCase() : 'not text';
}
console.log(shout('marley'));
console.log(shout(42));
// Output:
// MARLEY
// not text

// TODO 2
function fail(message: string): never {
  throw new Error(message);
}
try {
  fail('too heavy');
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
// Output: too heavy

// TODO 3
function double(input: unknown): number {
  return typeof input === 'number' ? input * 2 : 0;
}
console.log(double(4));
console.log(double('4'));
// Output:
// 8
// 0

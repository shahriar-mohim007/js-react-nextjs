// EXERCISE: Discriminated Unions
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/discriminated-unions/exercise.ts

type Result =
  | { status: 'success'; data: string }
  | { status: 'error'; message: string };

// TODO 1: Write `function show(result: Result): string`.
// Success returns the data, error returns `Failed: ${message}`.
// Print show({ status: 'success', data: 'ok' }) and show({ status: 'error', message: 'bad' })
// Expected output:
// ok
// Failed: bad

// TODO 2: Create `type Pet = { kind: 'dog'; name: string } | { kind: 'cat'; name: string; lives: number }`.
// Write `function describe(pet: Pet): string` with a switch on pet.kind:
// dog -> `${name} the dog`, cat -> `${name} has ${lives} lives`. Add a `never` default.
// Print describe for { kind: 'cat', name: 'Tom', lives: 9 }
// Expected output: Tom has 9 lives

// TODO 3 (extra): Add a third state `{ status: 'loading' }` to Result and handle it
// in show (return 'Loading...'). Print show({ status: 'loading' }).
// Expected output: Loading...

const starter: Result = { status: 'success', data: 'starter' };
console.log(starter.status);

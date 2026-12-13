// SOLUTION: Discriminated Unions

// SOLUTION 1 and 3 (Result already includes loading)
type Result =
  | { status: 'loading' }
  | { status: 'success'; data: string }
  | { status: 'error'; message: string };

function show(result: Result): string {
  if (result.status === 'loading') return 'Loading...';
  if (result.status === 'success') return result.data;
  return `Failed: ${result.message}`;
}
console.log(show({ status: 'success', data: 'ok' }));
console.log(show({ status: 'error', message: 'bad' }));
// Output:
// ok
// Failed: bad

// SOLUTION 2
type Pet = { kind: 'dog'; name: string } | { kind: 'cat'; name: string; lives: number };

function describe(pet: Pet): string {
  switch (pet.kind) {
    case 'dog':
      return `${pet.name} the dog`;
    case 'cat':
      return `${pet.name} has ${pet.lives} lives`;
    default: {
      const unreachable: never = pet;
      return unreachable;
    }
  }
}
console.log(describe({ kind: 'cat', name: 'Tom', lives: 9 }));
// Output: Tom has 9 lives

// SOLUTION 3 (extra)
console.log(show({ status: 'loading' }));
// Output: Loading...

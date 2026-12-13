// Topic: Discriminated unions - a shared "kind"/"status" tag decides the shape

// (A discriminated union: a union of object types, each with a unique literal tag.)

// 1. A LOADING / ERROR / SUCCESS STATE
type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: string[] };

function render(state: State): string {
  if (state.status === 'loading') return 'Loading...';
  if (state.status === 'error') return `Error: ${state.message}`; // message exists here
  return `Got ${state.data.length} items`; // data exists here
}
console.log(render({ status: 'loading' }));
console.log(render({ status: 'error', message: 'timeout' }));
console.log(render({ status: 'success', data: ['a', 'b'] }));
// Output:
// Loading...
// Error: timeout
// Got 2 items

// @ts-expect-error "message" only exists when status is 'error'
const bad: State = { status: 'loading', message: 'nope' };
console.log(bad.status);
// Output: loading

// 2. SWITCH + never = EXHAUSTIVE CHECK
type Shape = { kind: 'circle'; radius: number } | { kind: 'square'; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.round(Math.PI * shape.radius ** 2);
    case 'square':
      return shape.side ** 2;
    default: {
      const unreachable: never = shape; // errors if a kind is not handled
      return unreachable;
    }
  }
}
console.log(area({ kind: 'circle', radius: 2 }), area({ kind: 'square', side: 3 }));
// Output: 13 9

// 3. WHY never HELPS - add a new kind later and tsc flags every switch you forgot
// (Try adding { kind: 'triangle' } to Shape: the `never` line will show an error.)
type Bet = { kind: 'single'; team: string } | { kind: 'parlay'; teams: string[] };
const bet: Bet = { kind: 'parlay', teams: ['Lions', 'Bears'] };
console.log(bet.kind === 'parlay' ? bet.teams.length : 1);
// Output: 2

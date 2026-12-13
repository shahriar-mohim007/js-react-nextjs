// Topic: Summary of Types in Depth - one-page recap

// 1. INTERFACE / TYPE / INTERSECTION - describe and combine shapes
type Bet = { team: string; price: number };
type PlacedBet = Bet & { id: number };

// 2. DISCRIMINATED UNION + NARROWING - one tag decides the shape
type State<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T };

// 3. GENERICS - ApiResponse<T> works for any payload
type ApiResponse<T> = { success: boolean; data: T; message: string };

// 4. UTILITY TYPES, keyof, as const
type BetUpdate = Partial<Pick<PlacedBet, 'price'>>;
const TEAMS = ['Lions', 'Bears'] as const;
type Team = (typeof TEAMS)[number];

// 5. PUT IT TOGETHER
function render(state: State<PlacedBet[]>): string {
  switch (state.status) {
    case 'loading':
      return 'Loading...';
    case 'error':
      return `Error: ${state.message}`;
    case 'success':
      return state.data.map(b => `${b.team}@${b.price}`).join(', ');
    default: {
      const unreachable: never = state;
      return unreachable;
    }
  }
}
const response: ApiResponse<PlacedBet[]> = {
  success: true,
  message: 'ok',
  data: [{ id: 1, team: 'Lions', price: 1.9 }],
};
const team: Team = 'Bears';
const patch: BetUpdate = { price: 2.0 };
console.log(render({ status: 'success', data: response.data }));
console.log(render({ status: 'error', message: 'timeout' }));
console.log(team, patch);
// Output:
// Lions@1.9
// Error: timeout
// Bears { price: 2 }

// CHEAT SHEET
// type A = B & C         both shapes
// 'x' in obj / typeof    narrowing
// T extends { ... }      generic constraint
// Partial / Pick / Omit  reshape a type
// keyof T, T['k']        keys and field types
// as / ! / satisfies     escape hatch / escape hatch / safe check

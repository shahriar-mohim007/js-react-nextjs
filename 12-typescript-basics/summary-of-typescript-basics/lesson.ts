// Topic: Summary of TypeScript basics - one-page recap

// 1. TypeScript = JavaScript + types. Types are erased before running (node strips them).
//    Check with: tsc -p 12-typescript-basics/tsconfig.json
// 2. Annotate: `: string`. Let inference work when the value is obvious.
// 3. Basic types: string, number, boolean, null, undefined.
// 4. Arrays: string[], readonly number[]. Tuples: [string, number].
// 5. Avoid any. Use unknown and narrow with typeof. never = impossible.
// 6. Unions: string | number. Literals: 'GET' | 'POST'.
// 7. type Dog = { name: string; age?: number; readonly id: number }
// 8. Functions: (a: number) => number. Annotate params, return type optional but nice.
// 9. Objects: nested types, index signatures, ?. for optional parts.

// ONE EXAMPLE USING MOST OF IT
type Status = 'active' | 'retired';
type Employee = {
  readonly id: number;
  name: string;
  status: Status;
  manager?: { name: string };
};

const employees: Employee[] = [
  { id: 1, name: 'Alice', status: 'active', manager: { name: 'Zed' } },
  { id: 2, name: 'Bob', status: 'retired' },
  { id: 3, name: 'Carol', status: 'active' },
];

function describe(e: Employee): string {
  return `${e.name} (${e.status}), manager: ${e.manager?.name ?? 'none'}`;
}

console.log(employees.filter(e => e.status === 'active').map(describe));
// Output: [ 'Alice (active), manager: Zed', 'Carol (active), manager: none' ]

// @ts-expect-error 'paused' is not a Status
const bad: Employee = { id: 4, name: 'Dan', status: 'paused' };
console.log(bad.status);
// Output: paused

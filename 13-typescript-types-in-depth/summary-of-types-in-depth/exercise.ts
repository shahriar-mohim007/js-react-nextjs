// EXERCISE: Summary of Types in Depth
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/summary-of-types-in-depth/exercise.ts

type Employee = { id: number; name: string; email: string };
type ApiResponse<T> = { success: boolean; data: T; message: string };

// TODO 1: Create `type EmployeePreview = Pick<Employee, 'id' | 'name'>` and
// `const response: ApiResponse<EmployeePreview[]>` with success true, message 'ok',
// data [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }].

// TODO 2: Create `type State = { status: 'loading' } | { status: 'error'; message: string }
// | { status: 'success'; data: EmployeePreview[] }`. Write `function render(state: State): string`
// (switch with a `never` default): loading -> 'Loading...', error -> `Error: ${message}`,
// success -> the names joined with ', '.
// Print render({ status: 'success', data: response.data })
// and render({ status: 'error', message: 'timeout' })
// Expected output:
// Alice, Bob
// Error: timeout

// TODO 3 (extra): Create `const ROLES = ['admin', 'editor'] as const`, `type Role = (typeof ROLES)[number]`,
// and `function isRole(value: string): value is Role` using ROLES.includes.
// Print isRole('admin') and isRole('owner').
// Expected output:
// true
// false

const starter: Employee = { id: 0, name: 'Starter', email: 's@x.com' };
console.log(starter.name);

// SOLUTION: Summary of Types in Depth

type Employee = { id: number; name: string; email: string };
type ApiResponse<T> = { success: boolean; data: T; message: string };

// SOLUTION 1
type EmployeePreview = Pick<Employee, 'id' | 'name'>;
const response: ApiResponse<EmployeePreview[]> = {
  success: true,
  message: 'ok',
  data: [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ],
};

// SOLUTION 2
type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: EmployeePreview[] };

function render(state: State): string {
  switch (state.status) {
    case 'loading':
      return 'Loading...';
    case 'error':
      return `Error: ${state.message}`;
    case 'success':
      return state.data.map(e => e.name).join(', ');
    default: {
      const unreachable: never = state;
      return unreachable;
    }
  }
}
console.log(render({ status: 'success', data: response.data }));
console.log(render({ status: 'error', message: 'timeout' }));
// Output:
// Alice, Bob
// Error: timeout

// SOLUTION 3 (extra)
const ROLES = ['admin', 'editor'] as const;
type Role = (typeof ROLES)[number];
function isRole(value: string): value is Role {
  return (ROLES as readonly string[]).includes(value);
}
console.log(isRole('admin'));
console.log(isRole('owner'));
// Output:
// true
// false

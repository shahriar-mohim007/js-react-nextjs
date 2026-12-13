// EXERCISE: Generics Basics
// Solve the TODOs below. Run with: node 13-typescript-types-in-depth/generics-basics/exercise.ts

type ApiResponse<T> = { success: boolean; data: T; message: string };
type Employee = { id: number; name: string };

// TODO 1: Write `function last<T>(items: T[]): T` that returns the final item.
// Print last([1, 2, 3]) and last(['a', 'b'])
// Expected output:
// 3
// b

// TODO 2: Create `const response: ApiResponse<Employee[]>` with success true, message 'ok'
// and data [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]. Print response.data.length.
// Expected output: 2

// TODO 3 (extra): Write `function getName<T extends { name: string }>(item: T): string`
// returning item.name. Print getName({ name: 'Buddy', age: 3 }).
// Expected output: Buddy

const starter: ApiResponse<Employee> = {
  success: true,
  message: 'starter',
  data: { id: 0, name: 'Starter' },
};
console.log(starter.data.name);

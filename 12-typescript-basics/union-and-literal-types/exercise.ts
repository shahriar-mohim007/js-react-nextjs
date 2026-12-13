// EXERCISE: Union and literal types
// Solve the TODOs below. Run with: node 12-typescript-basics/union-and-literal-types/exercise.ts

// TODO 1: Change the parameter type so 'size' accepts a number OR a string.
// Then print label(10) and label('10 lb') - inside, return `Size: ${size}`
// Expected output:
// Size: 10
// Size: 10 lb
function label(size: number): string {
  return `Size: ${size}`;
}
console.log(label(10));

// TODO 2: Create type 'Role' = 'admin' | 'editor' | 'viewer'.
// Write 'canEdit(role: Role): boolean' that is true for admin and editor.
// Print canEdit('admin') and canEdit('viewer')
// Expected output:
// true
// false

// TODO 3: Write 'length(input: string | string[]): number' returning the length of the string,
// or the number of items if it is an array. Use Array.isArray to narrow.
// Print length('Rex') and length(['a', 'b'])
// Expected output:
// 3
// 2

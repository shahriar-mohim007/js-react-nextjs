// SOLUTION: Union and literal types

// TODO 1
function label(size: number | string): string {
  return `Size: ${size}`;
}
console.log(label(10));
console.log(label('10 lb'));
// Output:
// Size: 10
// Size: 10 lb

// TODO 2
type Role = 'admin' | 'editor' | 'viewer';
function canEdit(role: Role): boolean {
  return role === 'admin' || role === 'editor';
}
console.log(canEdit('admin'));
console.log(canEdit('viewer'));
// Output:
// true
// false

// TODO 3
function length(input: string | string[]): number {
  if (Array.isArray(input)) {
    return input.length;
  }
  return input.length;
}
console.log(length('Rex'));
console.log(length(['a', 'b']));
// Output:
// 3
// 2

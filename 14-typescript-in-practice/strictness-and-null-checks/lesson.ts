// Topic: Strictness and null checks
// tsconfig has "strict": true, which includes strictNullChecks:
// null and undefined are NOT allowed inside other types unless you write them.

type Employee = { id: number; name: string; manager?: { name: string } };

const employees: Employee[] = [
  { id: 1, name: 'Ana', manager: { name: 'Zed' } },
  { id: 2, name: 'Ben' },
];

// 1. find() RETURNS Employee | undefined (it may find nothing)
const ben = employees.find((employee) => employee.id === 2); // Employee | undefined

// @ts-expect-error ben is possibly undefined, check it first
console.log(ben.name);
// Output: Ben

if (ben) {
  console.log(ben.name); // narrowed to Employee inside the if
  // Output: Ben
}

// 2. OPTIONAL CHAINING ?. STOPS AT undefined; ?? GIVES A FALLBACK
const ana = employees.find((employee) => employee.id === 1);
const nobody = employees.find((employee) => employee.id === 99);
console.log(ana?.manager?.name, ben?.manager?.name, nobody?.name);
// Output: Zed undefined undefined
console.log(ben?.manager?.name ?? 'no manager');
// Output: no manager

// ?? only replaces null/undefined. || also replaces 0 and ''.
const limit: number | undefined = 0;
console.log(limit ?? 10, limit || 10);
// Output: 0 10

// 3. ! ("trust me, it exists") TURNS THE CHECK OFF. THE CRASH MOVES TO RUNTIME.
try {
  console.log(employees.find((employee) => employee.id === 99)!.name);
} catch (error: unknown) {
  console.log(error instanceof TypeError);
  // Output: true
}
// Prefer: an if check, ?. with ??, or throw your own clear Error.

// Topic: Generics basics - types that take a "type parameter", like <T>

// (A generic is a placeholder type. T is filled in by whatever you pass.)

// 1. A GENERIC FUNCTION
function first<T>(items: T[]): T {
  return items[0];
}
const firstNumber = first([5, 4, 3]); // T is number
const firstName = first(['Alice', 'Bob']); // T is string
console.log(firstNumber, firstName.toUpperCase());
// Output: 5 ALICE

// @ts-expect-error T is number here, so toUpperCase does not exist
console.log(firstNumber.toUpperCase?.());
// Output: undefined

// 2. A GENERIC TYPE - you will see ApiResponse<T> a lot in Next.js + Payload code
type ApiResponse<T> = {
  success: boolean;
  data: T;
  message: string;
};
type Dog = { name: string; age: number };

const dogResponse: ApiResponse<Dog> = {
  success: true,
  data: { name: 'Buddy', age: 3 },
  message: 'ok',
};
const listResponse: ApiResponse<string[]> = {
  success: true,
  data: ['Lions', 'Bears'],
  message: 'ok',
};
console.log(dogResponse.data.name, listResponse.data.length);
// Output: Buddy 2

// 3. CONSTRAINTS WITH extends - T must have at least these fields
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
console.log(longest('cat', 'horse'));
console.log(longest([1, 2, 3], [1]));
// Output:
// horse
// [ 1, 2, 3 ]

// @ts-expect-error a number has no length, so it breaks the constraint
console.log(longest(10, 20));
// Output: 20

// 4. MORE THAN ONE PARAMETER
function pair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
console.log(pair('Lions', 1.9));
// Output: [ 'Lions', 1.9 ]

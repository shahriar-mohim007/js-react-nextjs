// SOLUTION: Generics Basics

type ApiResponse<T> = { success: boolean; data: T; message: string };
type Employee = { id: number; name: string };

// SOLUTION 1
function last<T>(items: T[]): T {
  return items[items.length - 1];
}
console.log(last([1, 2, 3]));
console.log(last(['a', 'b']));
// Output:
// 3
// b

// SOLUTION 2
const response: ApiResponse<Employee[]> = {
  success: true,
  message: 'ok',
  data: [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ],
};
console.log(response.data.length);
// Output: 2

// SOLUTION 3 (extra)
function getName<T extends { name: string }>(item: T): string {
  return item.name;
}
console.log(getName({ name: 'Buddy', age: 3 }));
// Output: Buddy

// SOLUTION: Utility Types

type Employee = { id: number; name: string; email: string };

// SOLUTION 1
type EmployeeUpdate = Partial<Employee>;
const update: EmployeeUpdate = { name: 'Alicia' };
console.log(update);
// Output: { name: 'Alicia' }

// SOLUTION 2
type EmployeePreview = Pick<Employee, 'id' | 'name'>;
type NewEmployee = Omit<Employee, 'id'>;
const preview: EmployeePreview = { id: 1, name: 'Alice' };
const bob: NewEmployee = { name: 'Bob', email: 'bob@x.com' };
console.log(bob);
// Output: { name: 'Bob', email: 'bob@x.com' }

// SOLUTION 3 (extra)
const prices: Record<string, number> = { Lions: 1.9, Bears: 2.1 };
console.log(prices.Bears);
// Output: 2.1

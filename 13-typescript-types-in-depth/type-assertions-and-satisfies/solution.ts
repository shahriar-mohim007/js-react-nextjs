// SOLUTION: Type Assertions and satisfies

type Dog = { name: string; age: number };
const employees = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }];

// SOLUTION 1
const dog = JSON.parse('{"name":"Marley","age":3}') as Dog;
console.log(dog.age);
// Output: 3

// SOLUTION 2
const bob = employees.find(e => e.id === 2)!;
console.log(bob.name);
// Output: Bob

// SOLUTION 3 (extra)
const odds = { home: 1.9, away: 2.1 } satisfies Record<'home' | 'away', number>;
console.log(odds.home.toFixed(2));
// Output: 1.90

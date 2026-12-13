// SOLUTION: keyof, typeof and Indexed Access

type Employee = { id: number; name: string };
const dog = { name: 'Buddy', breed: 'Golden Retriever', age: 3 };

// SOLUTION 1
type EmployeeKey = keyof Employee;
const k: EmployeeKey = 'name';
console.log(k);
// Output: name

// SOLUTION 2
type DogShape = typeof dog;
type DogBreed = DogShape['breed'];
const breed: DogBreed = 'Lab';
console.log(breed);
// Output: Lab

// SOLUTION 3 (extra)
const TEAMS = ['Lions', 'Bears', 'Wolves'] as const;
type Team = (typeof TEAMS)[number];
const t: Team = 'Wolves';
console.log(t);
// Output: Wolves

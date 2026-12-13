// Topic: Utility types - built-in helpers that reshape an existing type

// (A utility type takes a type in and gives a modified type back.)

type Dog = { name: string; breed: string; age: number };

// 1. Partial - every field becomes optional (great for "update" payloads)
type DogUpdate = Partial<Dog>;
const update: DogUpdate = { age: 4 };
console.log(update);
// Output: { age: 4 }

// 2. Required - every field becomes mandatory
type Draft = { title?: string; slug?: string };
const full: Required<Draft> = { title: 'Hello', slug: 'hello' };
console.log(full.slug);
// Output: hello

// 3. Readonly - fields cannot be reassigned
const marley: Readonly<Dog> = { name: 'Marley', breed: 'Chocolate Lab', age: 3 };
// @ts-expect-error age is readonly
marley.age = 4;
console.log(marley.name);
// Output: Marley

// 4. Pick and Omit - keep some fields / drop some fields
type DogCard = Pick<Dog, 'name' | 'breed'>;
type NewDog = Omit<Dog, 'age'>;
const card: DogCard = { name: 'Buddy', breed: 'Golden Retriever' };
const newDog: NewDog = { name: 'Rex', breed: 'Lab' };
console.log(card, newDog);
// Output: { name: 'Buddy', breed: 'Golden Retriever' } { name: 'Rex', breed: 'Lab' }

// 5. Record - an object with known key type and value type
type Team = 'lions' | 'bears';
const odds: Record<Team, number> = { lions: 1.9, bears: 2.1 };
console.log(odds.bears);
// Output: 2.1

// @ts-expect-error "bears" is missing from the Record
const missing: Record<Team, number> = { lions: 1.9 };
console.log(missing.lions);
// Output: 1.9

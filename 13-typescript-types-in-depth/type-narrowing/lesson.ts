// Topic: Type narrowing - checking a value so TypeScript knows its exact type

// (Narrowing: inside an if, TypeScript shrinks a wide type to a specific one.)

type Dog = { name: string; bark: () => string };
type Cat = { name: string; meow: () => string };

// 1. TYPEOF, EQUALITY AND TRUTHINESS
function describe(value: string | number | null): string {
  if (value === null) return 'nothing'; // equality check
  if (typeof value === 'string') return value.toUpperCase(); // string here
  return value.toFixed(1); // number here
}
console.log(describe('buddy'), describe(3), describe(null));
// Output: BUDDY 3.0 nothing

function greet(name?: string): string {
  if (!name) return 'Hello, stranger'; // truthiness: undefined and '' are falsy
  return `Hello, ${name}`;
}
console.log(greet(), greet('Alice'));
// Output: Hello, stranger Hello, Alice

// 2. THE "in" CHECK - does the object have this key?
function speak(pet: Dog | Cat): string {
  if ('bark' in pet) return pet.bark();
  return pet.meow();
}
console.log(speak({ name: 'Rex', bark: () => 'woof' }));
console.log(speak({ name: 'Tom', meow: () => 'meow' }));
// Output:
// woof
// meow

// 3. INSTANCEOF - works on classes like Date and Error
function show(input: Date | string): string {
  if (input instanceof Date) return input.toISOString().slice(0, 10);
  return input;
}
console.log(show(new Date('2026-03-04')), show('plain'));
// Output: 2026-03-04 plain

// 4. CUSTOM TYPE GUARD - a function returning `x is Dog`
function isDog(pet: Dog | Cat): pet is Dog {
  return 'bark' in pet;
}
const pets: (Dog | Cat)[] = [
  { name: 'Rex', bark: () => 'woof' },
  { name: 'Tom', meow: () => 'meow' },
];
console.log(pets.filter(isDog).map(d => d.name));
// Output: [ 'Rex' ]

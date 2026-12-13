// SOLUTION: Type Narrowing

type Dog = { name: string; bark: () => string };
type Cat = { name: string; meow: () => string };

// SOLUTION 1
function double(value: string | number): string | number {
  if (typeof value === 'string') return value + value;
  return value * 2;
}
console.log(double('ab'));
console.log(double(4));
// Output:
// abab
// 8

// SOLUTION 2
function sound(pet: Dog | Cat): string {
  if ('bark' in pet) return pet.bark();
  return pet.meow();
}
console.log(sound({ name: 'Rex', bark: () => 'woof' }));
// Output: woof

// SOLUTION 3 (extra)
function isCat(pet: Dog | Cat): pet is Cat {
  return 'meow' in pet;
}
const pets: (Dog | Cat)[] = [
  { name: 'Rex', bark: () => 'woof' },
  { name: 'Tom', meow: () => 'meow' },
];
console.log(pets.filter(isCat).map(c => c.name));
// Output: [ 'Tom' ]

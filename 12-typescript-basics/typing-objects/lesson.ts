// Topic: Typing objects - nested shapes, index signatures, extra properties, optional chaining

// 1. NESTED OBJECT TYPES
type Address = { city: string; country: string };
type Owner = { name: string; address: Address };
type Dog = { name: string; owner: Owner };

const dog: Dog = {
  name: 'Rex',
  owner: { name: 'Sam', address: { city: 'Dhaka', country: 'Bangladesh' } },
};
console.log(dog.owner.address.city);
// Output: Dhaka

// 2. OPTIONAL FIELDS NEED ?. (optional chaining = stop and give undefined if missing)
type Course = { name: string; teacher?: { name: string } };
const course: Course = { name: 'JavaScript for beginners' };
console.log(course.teacher?.name);
// Output: undefined
console.log(course.teacher?.name ?? 'TBA');
// Output: TBA
// Plain '.name' is rejected (this function is never called, it would crash):
function unsafeName(c: Course): string {
  // @ts-expect-error teacher might be undefined, so .name alone is not safe
  return c.teacher.name;
}

// 3. INDEX SIGNATURE: ANY NUMBER OF KEYS, ALL WITH THE SAME VALUE TYPE
type Scores = { [dogName: string]: number };
const scores: Scores = { Rex: 10, Marley: 8 };
scores.Bella = 9;
console.log(Object.keys(scores));
// Output: [ 'Rex', 'Marley', 'Bella' ]
// @ts-expect-error values must be numbers
scores.Max = 'ten';
// Shortcut for the same idea: Record<string, number>
const ages: Record<string, number> = { Rex: 3 };
console.log(ages);
// Output: { Rex: 3 }

// 4. EXCESS PROPERTY CHECK: AN OBJECT LITERAL MAY NOT HAVE EXTRA KEYS
type Point = { x: number; y: number };
// @ts-expect-error 'z' is not part of Point
const p: Point = { x: 1, y: 2, z: 3 };
console.log(p);
// Output: { x: 1, y: 2, z: 3 }
// Passing an existing variable is allowed (the check only applies to fresh literals).
const extra = { x: 1, y: 2, z: 3 };
const q: Point = extra;
console.log(q.x);
// Output: 1

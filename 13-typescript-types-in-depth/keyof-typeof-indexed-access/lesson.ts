// Topic: keyof, typeof and indexed access - building types from existing values and types

// 1. keyof - a union of an object type's keys
type Dog = { name: string; breed: string; age: number };
type DogKey = keyof Dog; // 'name' | 'breed' | 'age'
const key: DogKey = 'breed';
console.log(key);
// Output: breed

// @ts-expect-error "color" is not a key of Dog
const badKey: DogKey = 'color';
console.log(badKey);
// Output: color

// 2. typeof (type position) - get the type of a value
const course = { name: 'JavaScript for beginners', duration: '3 hours' };
type Course = typeof course; // { name: string; duration: string }
const copy: Course = { name: 'Copy', duration: '1 hour' };
console.log(copy.duration);
// Output: 1 hour

// 3. INDEXED ACCESS - T['key'] is the type of that field
type DogAge = Dog['age']; // number
const age: DogAge = 3;
function getField<T, K extends keyof T>(obj: T, field: K): T[K] {
  return obj[field];
}
console.log(getField({ name: 'Buddy', breed: 'Lab', age }, 'age'));
// Output: 3

// 4. as const + (typeof LIST)[number] - the alternative to enum
const ROLES = ['admin', 'editor', 'viewer'] as const;
type Role = (typeof ROLES)[number]; // 'admin' | 'editor' | 'viewer'
const role: Role = 'editor';
console.log(role, ROLES.length);
// Output: editor 3

const STATUS = { Active: 'active', Archived: 'archived' } as const;
type Status = (typeof STATUS)[keyof typeof STATUS]; // 'active' | 'archived'
const status: Status = STATUS.Active;
console.log(status);
// Output: active

// @ts-expect-error 'owner' is not in ROLES
const badRole: Role = 'owner';
console.log(badRole);
// Output: owner

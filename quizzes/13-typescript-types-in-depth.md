# Quiz: Module 13 - TypeScript Types in Depth

## 1. Interfaces

**Q1.** Will this compile?
```ts
interface Course { name: string }
interface Course { duration: string }
const c: Course = { name: 'JS' };
```
- a) Yes
- b) No, duplicate interface name
- c) No, `duration` is missing

<details><summary>Answer</summary>c — the two declarations merge, so Course needs both fields.</details>

**Q2.** Which one can describe a union like `'ok' | 'error'`?
- a) `interface`
- b) `type`
- c) both

<details><summary>Answer</summary>b — only `type` can name unions.</details>

**Q3.** Which is correct?
- a) `interface Dog extends Animal { breed: string }`
- b) `interface Dog implements Animal { breed: string }`
- c) `interface Dog + Animal { breed: string }`

<details><summary>Answer</summary>a — interfaces grow with `extends`.</details>

## 2. Intersection Types

**Q1.** What does `type P = { a: string } & { b: number }` require?
- a) Either `a` or `b`
- b) Both `a` and `b`
- c) Only `a`

<details><summary>Answer</summary>b — `&` means "has everything from both".</details>

**Q2.** Will this compile?
```ts
type Pet = { name: string } & { age: number };
const p: Pet = { name: 'Buddy' };
```
- a) Yes
- b) No, `age` is missing
- c) No, `&` is invalid here

<details><summary>Answer</summary>b — an intersection needs every property.</details>

**Q3.** What is the type of `id` in `{ id: string } & { id: number }`?
- a) `string | number`
- b) `string`
- c) `never`

<details><summary>Answer</summary>c — nothing is both a string and a number.</details>

## 3. Type Narrowing

**Q1.** Which check narrows `string | number` to `string`?
- a) `typeof v === 'string'`
- b) `v instanceof string`
- c) `'string' in v`

<details><summary>Answer</summary>a — `typeof` is for primitives; `instanceof` is for classes.</details>

**Q2.** Will this compile?
```ts
function f(v: string | number) {
  return v.toUpperCase();
}
```
- a) Yes
- b) No, `toUpperCase` does not exist on `number`
- c) No, `v` has no type

<details><summary>Answer</summary>b — you must narrow before using a string-only method.</details>

**Q3.** What does `pet is Dog` in a return type mean?
- a) Returns a Dog
- b) Returns true/false and tells TypeScript the value is a Dog when true
- c) Converts pet to a Dog

<details><summary>Answer</summary>b — it is a custom type guard.</details>

## 4. Discriminated Unions

**Q1.** In `{ status: 'loading' } | { status: 'error'; message: string }`, what is `status`?
- a) A random string
- b) The tag that tells the shapes apart
- c) A generic

<details><summary>Answer</summary>b — the shared literal field is the discriminant.</details>

**Q2.** Will this compile?
```ts
type S = { status: 'loading' } | { status: 'error'; message: string };
function f(s: S) {
  if (s.status === 'loading') return s.message;
}
```
- a) Yes
- b) No, `message` does not exist when status is 'loading'
- c) No, `===` is not allowed

<details><summary>Answer</summary>b — the check narrows `s` to the loading shape.</details>

**Q3.** Why add `const x: never = shape` in a switch default?
- a) To silence errors
- b) To make tsc error when a union member is not handled
- c) To speed up the code

<details><summary>Answer</summary>b — an unhandled member is not `never`, so tsc complains.</details>

## 5. Generics Basics

**Q1.** What is the type of `r`?
```ts
function first<T>(items: T[]): T { return items[0]; }
const r = first(['a', 'b']);
```
- a) `string`
- b) `string[]`
- c) `T`

<details><summary>Answer</summary>a — T is filled in as string.</details>

**Q2.** Which is correct?
- a) `const r: ApiResponse = { ... }`
- b) `const r: ApiResponse<Dog> = { ... }`
- c) `const r: ApiResponse(Dog) = { ... }`

<details><summary>Answer</summary>b — generic types take their parameter in angle brackets.</details>

**Q3.** Will `longest(10, 20)` compile for `function longest<T extends { length: number }>(a: T, b: T)`?
- a) Yes
- b) No, numbers have no `length`
- c) Yes, but returns undefined

<details><summary>Answer</summary>b — the `extends` constraint rejects it.</details>

## 6. Utility Types

**Q1.** What does `Partial<Dog>` do?
- a) Makes every field optional
- b) Removes every field
- c) Makes every field readonly

<details><summary>Answer</summary>a — handy for update payloads.</details>

**Q2.** Which is correct to drop `age` from Dog?
- a) `Pick<Dog, 'age'>`
- b) `Omit<Dog, 'age'>`
- c) `Partial<Dog, 'age'>`

<details><summary>Answer</summary>b — `Omit` removes keys, `Pick` keeps them.</details>

**Q3.** Will this compile?
```ts
const o: Record<'a' | 'b', number> = { a: 1 };
```
- a) Yes
- b) No, `b` is missing
- c) No, Record needs one key

<details><summary>Answer</summary>b — every listed key is required.</details>

## 7. keyof, typeof and Indexed Access

**Q1.** What is `keyof { name: string; age: number }`?
- a) `string`
- b) `'name' | 'age'`
- c) `string | number`

<details><summary>Answer</summary>b — a union of the key names.</details>

**Q2.** Given `const ROLES = ['admin', 'editor'] as const`, what is `(typeof ROLES)[number]`?
- a) `string`
- b) `'admin' | 'editor'`
- c) `number`

<details><summary>Answer</summary>b — `as const` keeps the literal values.</details>

**Q3.** Which gives the type of the `age` field of Dog?
- a) `Dog.age`
- b) `Dog['age']`
- c) `keyof Dog.age`

<details><summary>Answer</summary>b — indexed access uses brackets.</details>

## 8. Type Assertions and satisfies

**Q1.** What does `'hello' as unknown as number` do at runtime?
- a) Converts it to NaN
- b) Throws an error
- c) Nothing, it is still the string 'hello'

<details><summary>Answer</summary>c — assertions are erased and check nothing.</details>

**Q2.** What does `!` in `list.find(...)!.name` do?
- a) Tells tsc the result is not undefined
- b) Makes find throw if nothing is found
- c) Negates the value

<details><summary>Answer</summary>a — and if you are wrong, you get a runtime crash.</details>

**Q3.** What does `satisfies` do that a type annotation does not?
- a) Checks the value and keeps its precise type
- b) Skips checking
- c) Converts the value

<details><summary>Answer</summary>a — you get validation without widening.</details>

## 9. Summary of Types in Depth

**Q1.** Best tool to model loading / error / success state?
- a) Intersection type
- b) Discriminated union
- c) `Partial`

<details><summary>Answer</summary>b — a tag field picks the right shape.</details>

**Q2.** Which is correct for an API payload of any type?
- a) `type ApiResponse<T> = { data: T }`
- b) `type ApiResponse = { data: T }`
- c) `type ApiResponse<> = { data }`

<details><summary>Answer</summary>a — declare T in angle brackets, then use it.</details>

**Q3.** Which is the safest way to use a value that might be a Dog or Cat?
- a) `value as Dog`
- b) Narrow it with `in` or a type guard
- c) `value!`

<details><summary>Answer</summary>b — narrowing is checked; `as` and `!` are escape hatches.</details>

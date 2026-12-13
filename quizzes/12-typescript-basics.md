# Module 12 — TypeScript Basics Quiz

## What is TypeScript

**Q1.** What happens to type annotations when the code runs?
- a) They are checked again at runtime
- b) They are removed (erased) before running
- c) They become comments in the output

<details><summary>Answer</summary>b — types exist only at compile time; Node strips them.</details>

**Q2.** Which command type-checks the project?
- a) `node file.ts`
- b) `tsc -p tsconfig.json`
- c) `npm run types`

<details><summary>Answer</summary>b — `tsc` is the compiler; `node` only runs the code.</details>

**Q3.** Does this compile under `strict`?
```ts
const owner: string = null;
```
- a) Yes
- b) No, null is not a string
- c) Only with `any`

<details><summary>Answer</summary>b — strict mode does not allow null where a string is expected.</details>

## Type Annotations and Inference

**Q1.** What type does TypeScript infer for `let duration = 3;`?
- a) `3`
- b) `number`
- c) `any`

<details><summary>Answer</summary>b — `let` can change, so it gets the wide type `number`.</details>

**Q2.** What type does `const direction = 'left';` get?
- a) `string`
- b) `'left'`
- c) `any`

<details><summary>Answer</summary>b — `const` cannot change, so the type is the exact value.</details>

**Q3.** Which one needs an explicit annotation?
- a) `const age = 3;`
- b) `const names = ['Rex'];`
- c) `function greet(name) {}`

<details><summary>Answer</summary>c — TS cannot guess parameter types (strict rejects an untyped one).</details>

## Basic Types

**Q1.** What does this print?
```ts
console.log(typeof null);
```
- a) `null`
- b) `object`
- c) `undefined`

<details><summary>Answer</summary>b — the old JS quirk; `typeof` at runtime is still plain JS.</details>

**Q2.** Which line is a compile error?
- a) `const a: number = 3.5;`
- b) `const b: boolean = 'true';`
- c) `const c: undefined = undefined;`

<details><summary>Answer</summary>b — a string is not a boolean.</details>

**Q3.** What is `typeof name` in a type position (`let x: typeof name`)?
- a) A string saying "string"
- b) The type of the variable `name`
- c) A runtime check

<details><summary>Answer</summary>b — in a type position it copies the variable's type at compile time.</details>

## Arrays and Tuples

**Q1.** Which is NOT a valid way to type an array of numbers?
- a) `number[]`
- b) `Array<number>`
- c) `number()`

<details><summary>Answer</summary>c — use `number[]` or `Array<number>`.</details>

**Q2.** Why does this fail to compile?
```ts
const frozen: readonly number[] = [1, 2];
frozen.push(3);
```
- a) `push` does not exist on readonly arrays
- b) The array is empty
- c) `number` is the wrong type

<details><summary>Answer</summary>a — readonly arrays have no mutating methods.</details>

**Q3.** What is a tuple?
- a) An array with a fixed length and a type per position
- b) An array of any items
- c) An object with optional keys

<details><summary>Answer</summary>a — e.g. `[string, number]` is exactly a name then an age.</details>

## any, unknown, never

**Q1.** Why avoid `any`?
- a) It is slow
- b) It turns off type checking for that value
- c) It is not allowed in `.ts` files

<details><summary>Answer</summary>b — mistakes slip through and crash at runtime.</details>

**Q2.** What must you do before using a value of type `unknown`?
- a) Nothing
- b) Narrow it, e.g. with `typeof`
- c) Cast it to `never`

<details><summary>Answer</summary>b — TS only lets you use it after you prove its type.</details>

**Q3.** What is the return type of a function that always throws?
- a) `void`
- b) `unknown`
- c) `never`

<details><summary>Answer</summary>c — it never returns at all.</details>

## Union and Literal Types

**Q1.** Which value is allowed?
```ts
let id: string | number;
```
- a) `id = true`
- b) `id = 'abc'`
- c) `id = null`

<details><summary>Answer</summary>b — only strings and numbers are in the union.</details>

**Q2.** Will this compile?
```ts
type Method = 'GET' | 'POST';
const m: Method = 'DELETE';
```
- a) Yes
- b) No, 'DELETE' is not in the union
- c) Yes, but with a warning

<details><summary>Answer</summary>b — a literal union allows only the listed values.</details>

**Q3.** Inside `if (typeof value === 'string') { ... }`, what is `value`?
```ts
function f(value: string | number) {}
```
- a) `string | number`
- b) `string`
- c) `number`

<details><summary>Answer</summary>b — narrowing: the check proves the type inside the branch.</details>

## Type Aliases

**Q1.** What does `age?: number` mean in a type?
- a) age is required
- b) age may be missing (number or undefined)
- c) age is read-only

<details><summary>Answer</summary>b — `?` makes the field optional.</details>

**Q2.** What is the error here?
```ts
type Dog = { readonly id: number; name: string };
const dog: Dog = { id: 1, name: 'Rex' };
dog.id = 2;
```
- a) `id` is readonly and cannot be reassigned
- b) `name` is missing
- c) No error

<details><summary>Answer</summary>a — `readonly` blocks reassignment at compile time.</details>

**Q3.** Which is a valid alias?
- a) `type Price = string;`
- b) `alias Price = string;`
- c) `type Price: string;`

<details><summary>Answer</summary>a — `type Name = ...;`</details>

## Typing Functions

**Q1.** What does this print at runtime (ignoring the compiler error)?
```ts
function add(a: number, b: number): number { return a + b; }
console.log(add(1, '2'));
```
- a) `3`
- b) `12`
- c) It throws

<details><summary>Answer</summary>b — types are erased, so JS concatenates; tsc would have warned you.</details>

**Q2.** What return type fits a function that only logs?
- a) `void`
- b) `never`
- c) `null`

<details><summary>Answer</summary>a — it returns nothing useful.</details>

**Q3.** Which is the correct type for a callback that takes a number and returns a number?
- a) `(n: number) => number`
- b) `n: number => number`
- c) `function(number): number`

<details><summary>Answer</summary>a — parameter list, arrow, return type.</details>

## Typing Objects

**Q1.** What is `course.teacher?.name` when `teacher` is missing?
- a) It throws
- b) `undefined`
- c) `null`

<details><summary>Answer</summary>b — optional chaining stops and gives `undefined`.</details>

**Q2.** What does `{ [dogName: string]: number }` describe?
- a) An object with any string keys and number values
- b) An array of numbers
- c) An object with exactly one key

<details><summary>Answer</summary>a — it is an index signature.</details>

**Q3.** Why does this fail?
```ts
type Point = { x: number; y: number };
const p: Point = { x: 1, y: 2, z: 3 };
```
- a) `z` is an extra property in an object literal
- b) `x` is missing
- c) It does not fail

<details><summary>Answer</summary>a — excess property check on fresh object literals.</details>

## Summary of TypeScript Basics

**Q1.** Which statement is true?
- a) TS changes how JS runs
- b) TS checks code before running and adds nothing at runtime
- c) TS needs a framework

<details><summary>Answer</summary>b — it is checking only; types are erased.</details>

**Q2.** Best type for a value that is either a string or `null`?
- a) `string | null`
- b) `any`
- c) `string?`

<details><summary>Answer</summary>a — a union makes the "maybe missing" case explicit.</details>

**Q3.** Which is the safest way to accept data of unknown shape?
- a) `any`
- b) `unknown` then narrow
- c) `never`

<details><summary>Answer</summary>b — `unknown` forces a check before use.</details>

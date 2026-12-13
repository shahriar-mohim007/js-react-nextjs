# Module 14 Quiz: TypeScript in Practice

## Typing API responses

**Q1.** What type does `JSON.parse('{"a":1}')` return?
- a) `unknown`
- b) `any`
- c) `object`

<details><summary>Answer</summary>b — `any` turns type checking off, so validate it before trusting it.</details>

**Q2.** What does `ApiResponse<Team[]>` mean?
- a) A response whose `data` is an array of `Team`
- b) A response that holds one `Team`
- c) A response with no `data`

<details><summary>Answer</summary>a — the `T` in `ApiResponse<T>` is replaced by `Team[]`.</details>

**Q3.** Why take parsed JSON as `unknown` instead of `any`?
- a) It runs faster
- b) It forces you to check the shape before using it
- c) It removes the need for types

<details><summary>Answer</summary>b — `unknown` cannot be used until you narrow it with checks.</details>

## Typing async functions

**Q1.** What is the correct return type of `async function getScore(): ??? { return 5; }`?
- a) `number`
- b) `Promise<number>`
- c) `Promise<void>`

<details><summary>Answer</summary>b — an async function always returns a promise of what you return.</details>

**Q2.** In `catch (error: unknown)`, how do you safely read `error.message`?
- a) `error.message` directly
- b) `if (error instanceof Error) { error.message }`
- c) `error!.message`

<details><summary>Answer</summary>b — anything can be thrown, so narrow to `Error` first.</details>

**Q3.** `const [a, b] = await Promise.all([getScore(1), getName(1)])` gives which types?
- a) `number` and `string`
- b) both `number | string`
- c) both `Promise`

<details><summary>Answer</summary>a — Promise.all keeps each type in order and await unwraps them.</details>

## Typing props-like objects

**Q1.** What does `title?: string` mean in a Props type?
- a) `title` must be a string
- b) `title` may be left out
- c) `title` is always `null`

<details><summary>Answer</summary>b — the `?` makes the property optional, so it is `string | undefined`.</details>

**Q2.** Which type fits a callback prop that receives an id and returns nothing?
- a) `onSelect: string`
- b) `onSelect: (id: string) => void`
- c) `onSelect?: void`

<details><summary>Answer</summary>b — it describes a function taking a string and returning nothing.</details>

**Q3.** What does this print?
```ts
function show({ title = 'Teams' }: { title?: string }) {
  return title;
}
console.log(show({}));
```
- a) `undefined`
- b) `Teams`
- c) A compile error

<details><summary>Answer</summary>b — the default fills in when the optional prop is missing.</details>

## Strictness and null checks

**Q1.** What type does `[1, 2, 3].find((n) => n > 1)` return?
- a) `number`
- b) `number | undefined`
- c) `number | null`

<details><summary>Answer</summary>b — `find` returns `undefined` when nothing matches.</details>

**Q2.** What does `limit ?? 10` return when `limit` is `0`?
- a) `10`
- b) `0`
- c) `undefined`

<details><summary>Answer</summary>b — `??` only replaces `null` and `undefined`, not `0`.</details>

**Q3.** Why is `list.find(...)!.name` risky?
- a) It is slower
- b) The `!` hides the check, so a missing item crashes at runtime
- c) It is a syntax error

<details><summary>Answer</summary>b — `!` tells the compiler to trust you; if you are wrong, you get a TypeError.</details>

## Modules and type imports

**Q1.** Which import is for a type only?
- a) `import type { Player } from './types.ts'`
- b) `import { Player } from './types.ts'`
- c) `import * as Player from './types.ts'`

<details><summary>Answer</summary>a — `import type` is erased, so nothing is loaded at runtime.</details>

**Q2.** Why must imports in these files end with `.ts`?
- a) Node runs the files directly and needs the real file name
- b) TypeScript forbids other names
- c) It makes types faster

<details><summary>Answer</summary>a — Node does not guess extensions; bundlers like Next.js do.</details>

**Q3.** What can you put inside `export type`?
- a) Only classes
- b) Type aliases and interfaces
- c) Only constants

<details><summary>Answer</summary>b — `export type` shares type aliases and interfaces, and leaves no runtime code.</details>

## Reading compiler errors

**Q1.** What does `Type 'string' is not assignable to type 'number'` (TS2322) mean?
- a) A number was put where a string is needed
- b) A string was put where a number is needed
- c) A name is missing

<details><summary>Answer</summary>b — read it as "this string cannot go into that number slot".</details>

**Q2.** Which error is `'first' is possibly 'undefined'`?
- a) TS18048
- b) TS2304
- c) TS7006

<details><summary>Answer</summary>a — TS18048 means check the value before using it.</details>

**Q3.** `Cannot find name 'teamName'` (TS2304) most likely means:
- a) The name has the wrong type
- b) The name was never declared or imported
- c) The name is read-only

<details><summary>Answer</summary>b — look for a typo or a missing import.</details>

## Generated types like Payload

**Q1.** What does `logo?: string | Media` tell you?
- a) `logo` is an id or a full `Media` object, and may be missing
- b) `logo` is always a `Media`
- c) `logo` is always a string

<details><summary>Answer</summary>a — relationship fields are an id or the populated object.</details>

**Q2.** Which check narrows `string | Media` to `Media`?
- a) `typeof logo === 'object'` (after ruling out `null`)
- b) `logo.length`
- c) `logo === 'Media'`

<details><summary>Answer</summary>a — only the object case can be `Media`.</details>

**Q3.** What does `url ?? undefined` do when `url` is `null`?
- a) Returns `null`
- b) Returns `undefined`
- c) Throws

<details><summary>Answer</summary>b — `??` swaps `null` for `undefined`, which fits `string | undefined`.</details>

## Summary of TypeScript in practice

**Q1.** What is the safest way to handle JSON of unknown shape?
- a) Cast it with `as FutureSection[]`
- b) Take it as `unknown` and validate each part
- c) Type it as `any`

<details><summary>Answer</summary>b — a cast only silences the compiler; validation actually checks the data.</details>

**Q2.** `prices.reduce((top, p) => (p.odds > top.odds ? p : top))` returns:
- a) The price with the lowest odds
- b) The price with the highest odds
- c) The first price

<details><summary>Answer</summary>b — it keeps whichever price has the larger `odds`.</details>

**Q3.** Why skip a row with no valid prices in `normalize`?
- a) The type says every row has a `best` price
- b) Empty arrays are illegal in JSON
- c) TypeScript removes them

<details><summary>Answer</summary>a — without a price there is no `best`, so the row would break its own type.</details>

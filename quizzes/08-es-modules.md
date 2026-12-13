# Module 8 — ES Modules Quiz

## Why modules

**Q1.** What file extension makes Node treat a file as an ES module (without a `package.json`)?
- a) `.js`
- b) `.mjs`
- c) `.json`

<details><summary>Answer</summary>b — `.mjs` tells Node to use `import`/`export`.</details>

**Q2.** `a.mjs` has `const count = 1;` and `b.mjs` has `const count = 2;`. What happens when `a.mjs` imports `b.mjs`?
- a) Error: `count` is already declared
- b) Both files keep their own `count`
- c) `b.mjs` overwrites `count` in `a.mjs`

<details><summary>Answer</summary>b — every module has its own scope.</details>

**Q3.** A helper module declares `const secret = 'x';` but does not export it. What does `typeof secret` give in another file?
- a) `"string"`
- b) `"object"`
- c) `"undefined"`

<details><summary>Answer</summary>c — anything not exported stays private to its module.</details>

## Named exports

**Q1.** Which line correctly imports two named exports?
- a) `import add, multiply from './math.mjs';`
- b) `import { add, multiply } from './math.mjs';`
- c) `import (add, multiply) from './math.mjs';`

<details><summary>Answer</summary>b — named exports go inside `{ }`.</details>

**Q2.** Spot the bug: why does this fail in Node?
```js
import { add } from './math';
```
- a) `add` must be a default export
- b) `import` cannot be used with functions
- c) The path is missing the `.mjs` extension

<details><summary>Answer</summary>c — Node needs the full file name, e.g. `./math.mjs`.</details>

**Q3.** `math.mjs` exports `PI`. What happens with `import { PI } from './math.mjs'; PI = 3;`?
- a) A `TypeError`, imports are read-only
- b) `PI` becomes 3 in both files
- c) `PI` becomes 3 only in this file

<details><summary>Answer</summary>a — you cannot reassign an imported binding.</details>

## Default exports

**Q1.** How many default exports can one file have?
- a) One
- b) Two
- c) As many as you want

<details><summary>Answer</summary>a — one per file, but named exports can be many.</details>

**Q2.** `greeting.mjs` has `export default function greet() {}`. Which import is valid?
- a) `import { greet } from './greeting.mjs';`
- b) `import greet from './greeting.mjs';`
- c) Both a and b

<details><summary>Answer</summary>b — a default import has no `{ }`; (a) would look for a named export `greet`.</details>

**Q3.** What does this import?
```js
import hello, { defaultName } from './greeting.mjs';
```
- a) The default export as `hello`, and the named export `defaultName`
- b) Two named exports
- c) Two default exports

<details><summary>Answer</summary>a — default comes first, named exports follow inside `{ }`.</details>

## Renaming imports and namespace

**Q1.** Two files both export `format`. How do you import both?
- a) `import { format, format } from ...`
- b) `import { format as formatMoney } from './money.mjs';` and `import { format as formatDate } from './dates.mjs';`
- c) It is not possible

<details><summary>Answer</summary>b — `as` gives each import its own local name.</details>

**Q2.** After `import * as money from './money.mjs';`, how do you call its `parse` function?
- a) `parse('42')`
- b) `money.parse('42')`
- c) `money(parse)('42')`

<details><summary>Answer</summary>b — the namespace is an object holding every export.</details>

**Q3.** What does `Object.keys(money)` return for a module that exports `parse`, `format`, `version`?
- a) `[ 'parse', 'format', 'version' ]`
- b) `[]`
- c) `[ 'format', 'parse', 'version' ]`

<details><summary>Answer</summary>c — namespace keys come out sorted alphabetically.</details>

## Re-exporting and barrel files

**Q1.** What does `export { Hero } from './hero.mjs';` do?
- a) Imports `Hero` and uses it in this file
- b) Passes `Hero` through so others can import it from this file
- c) Deletes `Hero` from `hero.mjs`

<details><summary>Answer</summary>b — it re-exports; `Hero` is not usable inside the barrel itself.</details>

**Q2.** Does `export * from './banner.mjs';` re-export banner's default export?
- a) Yes
- b) Yes, as `default`
- c) No

<details><summary>Answer</summary>c — `export *` skips defaults; use `export { default as Banner } from ...`.</details>

**Q3.** Why use a barrel file like `blocks/index.mjs`?
- a) It makes the code run faster
- b) Node requires it
- c) Users import many things from one place

<details><summary>Answer</summary>c — one import path instead of one per file, like `src/blocks/allBlocks.ts`.</details>

## CommonJS vs ESM

**Q1.** Which line is CommonJS?
- a) `const fs = require('node:fs');`
- b) `import fs from 'node:fs';`
- c) `export default fs;`

<details><summary>Answer</summary>a — `require` and `module.exports` are CommonJS.</details>

**Q2.** What does `typeof require` print inside a `.mjs` file?
- a) `"function"`
- b) `"undefined"`
- c) `"object"`

<details><summary>Answer</summary>b — `require` and `module` do not exist in ES modules.</details>

**Q3.** Which extension means CommonJS in Node?
- a) `.cjs`
- b) `.esm`
- c) `.mjs`

<details><summary>Answer</summary>a — `.cjs` is CommonJS, `.mjs` is an ES module.</details>

## Dynamic import

**Q1.** What does `import('./x.mjs')` return?
- a) The module's exports directly
- b) A Promise
- c) Nothing

<details><summary>Answer</summary>b — so use `await` (or `.then`).</details>

**Q2.** A module has `export default function chart() {}`. How do you get it after `const mod = await import('./chart.mjs');`?
- a) `mod.default`
- b) `mod.chart`
- c) `mod`

<details><summary>Answer</summary>a — a default export lives on the `default` property.</details>

**Q3.** What is the main reason to use dynamic import?
- a) To load code only when it is needed
- b) To make imports read-write
- c) To avoid writing file paths

<details><summary>Answer</summary>a — lazy loading keeps the first load small; Next.js `dynamic()` uses the same idea.</details>

## Summary of modules

**Q1.** Which pair is correct?
- a) Named: `import x from`, default: `import { x } from`
- b) Named: `import { x } from`, default: `import x from`
- c) Both use `import { x } from`

<details><summary>Answer</summary>b — named exports use `{ }`, a default does not.</details>

**Q2.** Which line makes a Next.js-style page file importable as `import Page from './page.mjs'`?
- a) `export const Page = ...`
- b) `module.exports = Page`
- c) `export default function Page() {}`

<details><summary>Answer</summary>c — `export default` pairs with a no-brace import.</details>

**Q3.** What does this print?
```js
import * as shop from './index.mjs'; // exports: total, formatPrice, currency
console.log(Object.keys(shop));
```
- a) `[ 'currency', 'formatPrice', 'total' ]`
- b) `[ 'total', 'formatPrice', 'currency' ]`
- c) `[ 'default' ]`

<details><summary>Answer</summary>a — namespace keys are sorted alphabetically.</details>

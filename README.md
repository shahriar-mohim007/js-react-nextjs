# JavaScript Course for Beginners

Learn JavaScript from scratch, then move to React and Next.js.

## Folder structure

Each concept has its own folder with:
- `lesson.js` — Learn the concept
- `exercise.js` — Practice problems (solve these)
- `solution.js` — Check your answers

```
01-basics/
  ├── variables/
  │   ├── lesson.js
  │   ├── exercise.js
  │   └── solution.js
  ├── constants/
  └── ...
02-operators/ ... 10-fetch-and-json/   (same layout)
08-es-modules/                          (uses .mjs files, see its topics)
11-dom-and-events/                      (open the .html files in a browser)
12-typescript-basics/ ... 14-typescript-in-practice/   (.ts files, see below)
quizzes/
  └── 01-basics.md ... 14-typescript-in-practice.md
```

Each module also has a quiz in `quizzes/` (3 questions per topic, answers hidden in `<details>`).

## How to learn

**1. Learn the concept:**
```bash
node 01-basics/variables/lesson.js
```

**2. Solve the exercises:**
```bash
node 01-basics/variables/exercise.js
```

**3. Check your answers:**
Open `solution.js` to see how it's done.

## Topics to learn (in order)

1. **01-basics** — setup, variables, constants, primitive types, dynamic typing, objects, arrays, functions
2. **02-operators** — arithmetic, assignment, comparison, equality, ternary, logical, precedence
3. **03-control-flow** — if/else, switch, for / while / do-while, for-in / for-of, break and continue, plus the max, FizzBuzz and even/odd exercises
4. **04-objects** — object literals, factory and constructor functions, value vs reference, cloning, Math, strings, template literals, Date
5. **05-arrays** — add, find, remove, slice, spread, sort, every / some, filter, map, reduce, arrow functions
6. **06-functions** — declarations vs expressions, hoisting, rest and default parameters, getters and setters, try/catch, scope, `let` vs `var`, `this`
7. **07-destructuring-and-spread** — array and object destructuring, renaming and defaults, function parameters, object spread and rest, `?.` and `??`
8. **08-es-modules** — `import` / `export`, default vs named, re-exporting, CommonJS vs ESM, dynamic import (run with `node file.mjs`)
9. **09-async-javascript** — callbacks, promises, chaining, `Promise.all`, `async/await`, error handling, sequential vs parallel, the event loop
10. **10-fetch-and-json** — JSON, `fetch`, status codes and errors, POST requests, URLs and query params, a tiny API client (runs offline)
11. **11-dom-and-events** — selecting and changing elements, creating and removing them, events, delegation, a todo-list mini project (browser only)

12. **12-typescript-basics** — what TypeScript is, annotations and inference, basic types, arrays and tuples, `any` / `unknown` / `never`, unions, type aliases, typing functions and objects
13. **13-typescript-types-in-depth** — interfaces, intersections, narrowing, discriminated unions, generics, utility types, `keyof` / `typeof`, assertions and `satisfies`
14. **14-typescript-in-practice** — typing API responses and async code, props-style objects, null checks, type imports, reading compiler errors, Payload-style generated types

### Running the TypeScript modules

Node 22.18+ runs `.ts` files directly (it strips the types), so:

```bash
node 12-typescript-basics/what-is-typescript/lesson.ts
```

Node does not check types. To type-check a module, use the TypeScript compiler (`tsc`) with the `tsconfig.json` in that module's folder:

```bash
tsc -p 12-typescript-basics/tsconfig.json
```

If you don't have `tsc`, install it with `npm install -g typescript`. The lessons use only "erasable" TypeScript, so there is no `enum` or `namespace`.

After that: React, then Next.js.

## Getting started

```bash
node 01-basics/variables/lesson.js
```

Read the code, understand the examples, then solve the exercises!

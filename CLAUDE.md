# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# JavaScript Course for Beginners — Claude Code Tutor Guide

Source: freeCodeCamp "JavaScript Course for Beginners", taught by Stephen (3h 35m, https://www.youtube.com/watch?v=Zi-Q0t4gMC8).
Built from the video's chapter list and transcript. Claude Code uses it to generate lessons, code examples, exercises, quizzes, and solutions for each topic.

## How the video teaches (match this style)

- 7 sections: intro/setup, variables, operators, control flow, objects, arrays, functions. Each ends with a short quiz.
- Everything is run with Node in VS Code: create `variables.js`, `arrays.js` etc., then `node arrays.js`.
- Examples are tiny and built live with `console.log`; the instructor introduces the idea, shows the code, runs it, then shows the variation.
- Recurring examples: a `dog` object (name, breed, age, weight in pounds), a `course` object (name "JavaScript for beginners", duration 3 hours), an `employees` array of `{ id, name }` objects, and number arrays like `[5, 4, 3, 2, 1]` / `[1, 2, 3, 4, 5, 6]`.
- Reuse these same examples in generated lessons so the files match what the student sees on screen.

## Your role

You are a JavaScript tutor and project scaffolder. For every topic below, generate runnable code, short explanations, exercises, and quizzes. Keep answers terse and in plain English. Show options before big decisions.

## Ground rules

- Plain JavaScript (ES2015+), run with Node.js (`node file.js`). No frameworks. TypeScript only in modules 12–14, and only "erasable" TS (no `enum`, no `namespace`) so Node 22.18+ can strip types and run `.ts` directly.
- Use `const` by default, `let` when reassigning, never `var` (except in the "Let vs Var" lesson, to show the difference).
- Use `===` over `==` (except in the "Equality Operators" lesson, to show the difference).
- One concept per file. Every file starts with a one-line comment stating the topic.
- Print results with `console.log` and add a `// Output:` comment showing the expected result.
- Examples are short (under 40 lines), self-contained, and runnable with no setup.
- Never skip the exercise or quiz for a topic unless asked.

## Folder structure

The repo root is the course root (no `js-course/` wrapper). One folder per module, one kebab-case subfolder per topic (no `NN-` prefix on topics):

```
01-basics/variables/{lesson,exercise,solution}.js
...
07-destructuring-and-spread/ … 10-fetch-and-json/   same .js layout
08-es-modules/<topic>/*.mjs                          ESM; helper modules (e.g. math.mjs) sit beside lesson files
11-dom-and-events/<topic>/{lesson,exercise,solution}.{html,js} + theory.md   browser only
12-typescript-basics/ … 14-typescript-in-practice/  <topic>/*.ts, one tsconfig.json per module
quizzes/NN-<module>.md
```

## Running

```bash
node 01-basics/variables/lesson.js                          # JS modules 01–07, 09–10
node 08-es-modules/named-exports/lesson.mjs                 # ESM
open 11-dom-and-events/events-basics/lesson.html            # DOM (browser; check DevTools console)
node 12-typescript-basics/type-aliases/lesson.ts            # TS runs via type stripping (Node 22.18+)
tsc -p 12-typescript-basics/tsconfig.json                   # type-check a TS module (noEmit, strict)
```

No package.json, test runner, or linter — verify a file by running it and comparing to its `// Output:` comments. Module 10 must stay offline (fetch uses `data:` URLs, no network).

## Per-topic template

For each topic folder, create:

1. `lesson.js` — explanation as comments plus 2–4 runnable examples.
2. `exercise.js` — 2–3 tasks with `// TODO:` markers and the expected output in comments.
3. `solution.js` — working answers.

Use `.mjs` in module 08, `.ts` in 12–14, and `.html` + `.js` pairs (plus `theory.md`) in module 11.
4. A 3-question quiz appended to `quizzes/<module>.md` (question, 3–4 options, answer, one-line reason).

## Commands (what the user can ask)

- `setup` — create the folder structure and README.
- `lesson <topic>` — generate the lesson file for one topic.
- `module <name>` — generate all lessons, exercises, and quiz for one module.
- `exercise <topic>` — generate exercise + solution only.
- `quiz <module>` — generate or refresh the quiz.
- `explain <topic>` — short plain-English explanation, no files.
- `review <file>` — review the user's code against the course concepts and suggest fixes.
- `project` — generate a capstone mini-project (see bottom).
- `run <file>` — run it with Node and show the output.

---

## Curriculum

Timestamps refer to the video.

### Module 1 — Basics (0:00–31:30) → `01-basics/`

| # | Topic | Time | Generate |
|---|-------|------|----------|
| 1 | Introduction | 0:00 | README with course map |
| 2 | What is JavaScript? | 1:22 | Short note: where JS runs (browser, Node), ECMAScript |
| 3 | Setting up the Development Environment | 2:30 | Setup guide: install Node + VS Code, run `node hello.js`, a minimal `index.html` + `script.js` |
| 4 | Variables | 7:46 | `let` declaration, assignment, naming rules, multiple declarations |
| 5 | Constants | 12:40 | `const`, what happens on reassignment (try/catch demo) |
| 6 | Primitive Types | 14:31 | string, number, boolean, undefined, null (+ `typeof`) |
| 7 | Dynamic Typing | 19:30 | Same variable changing type, `typeof` checks |
| 8 | Objects | 21:13 | Object literal, dot vs bracket notation |
| 9 | Arrays | 24:38 | Create, index, `length`, mixed types |
| 10 | Functions | 27:24 | Declare, call, parameters, return values |
| 11 | Types of Functions | 29:48 | Performing a task vs calculating a value |
| 12 | Summary of Variables | 31:30 | One-page recap file |

### Module 2 — Operators (32:31–56:31) → `02-operators/`

| # | Topic | Time | Generate |
|---|-------|------|----------|
| 1 | Intro to Operators | 32:31 | Overview table |
| 2 | Arithmetic Operators | 32:45 | `+ - * / % **`, `++`, `--` |
| 3 | Assignment Operator | 35:43 | `=`, `+=`, `-=`, `*=` |
| 4 | Comparison Operators | 36:24 | `> >= < <= == != ` with strings and numbers |
| 5 | Equality Operators | 38:22 | Strict (`===`) vs loose (`==`), type coercion examples |
| 6 | The Ternary Operator | 41:39 | `cond ? a : b` rewrites of if/else |
| 7 | Logical Operators | 43:47 | `&&`, `\|\|`, `!` with booleans |
| 8 | Logical Operators with Non-booleans | 51:19 | Truthy/falsy values, short-circuit, default values with `\|\|` |
| 9 | Operator Precedence | 54:37 | Parentheses vs default order |
| 10 | Summary of Operators | 55:29 | Recap file |

Truthy/falsy cheat sheet to include: falsy = `undefined`, `null`, `0`, `""`, `NaN`, `false`; everything else is truthy.

### Module 3 — Control Flow (56:31–1:35:03) → `03-control-flow/`

| # | Topic | Time | Generate |
|---|-------|------|----------|
| 1 | If-Else Statements | 56:31 | Hour-of-day greeting, `else if` chains |
| 2 | Switch-Case Statements | 1:01:03 | Role/day examples, `break`, `default` |
| 3 | For Loops | 1:05:32 | Count up/down, odd numbers |
| 4 | While Loops | 1:10:58 | Loop with changing condition |
| 5 | Do-while Loops | 1:14:05 | Runs at least once demo |
| 6 | Infinite Loops | 1:15:44 | What causes them, how to avoid (do NOT leave runnable; keep the bad version commented out) |
| 7 | For-in Loops | 1:17:33 | Iterate object keys (and array indexes) |
| 8 | For-of Loops | 1:19:43 | Iterate array values |
| 9 | Break and Continue | 1:21:38 | Exit early, skip iteration |
| 10 | Exercise: Max of two numbers | 1:30:01 | `max(a, b)` function |
| 11 | Exercise: FizzBuzz | 1:31:05 | 3 → Fizz, 5 → Buzz, both → FizzBuzz, else the number |
| 12 | Exercise: Even and Odd Numbers | 1:33:36 | Print "even"/"odd" for 0–10 |
| 13 | Summary of Control Flow | 1:35:03 | Recap file |

Exercise specs (from the video):

- Max of two numbers: `maxNum(num1, num2)` returns the larger one. The video solves it with a ternary: `num1 >= num2 ? num1 : num2`. Test: `maxNum(2, 1)` → `2`.
- FizzBuzz: `fizzBuzz(number)` returns `'FizzBuzz'` if divisible by 3 and 5, `'Fizz'` if only by 3, `'Buzz'` if only by 5, otherwise the original number. (The video notes this is a common junior-developer screening question.)
- Even and odd: `displayEvenNumbers(array)` loops with `for...of` and logs numbers where `number % 2 === 0`. Test with `[1..10]`. Then copy it into `displayOddNumbers`, changing the check to `!== 0`.

### Module 4 — Objects (1:35:55–2:13:12) → `04-objects/`

| # | Topic | Time | Generate |
|---|-------|------|----------|
| 1 | Object Literals | 1:35:55 | Object with properties and a method |
| 2 | Factory Functions | 1:37:26 | `createCircle(radius)` returning an object |
| 3 | Constructor Functions | 1:40:33 | `function Circle(radius)` with `new`, what `this` is |
| 4 | Objects are Dynamic | 1:44:10 | Add/delete properties after creation |
| 5 | The Constructor Property | 1:46:39 | `obj.constructor`, built-in constructors |
| 6 | Functions are Objects | 1:48:25 | `fn.name`, `fn.length`, `call`, `apply` |
| 7 | Value vs Reference Types | 1:51:31 | Copy primitives vs share objects, passing to functions |
| 8 | Enumerating Properties of an Object | 1:53:54 | `for...in`, `Object.keys`, `Object.entries`, `in` operator |
| 9 | Cloning an Object | 1:57:43 | `Object.assign`, spread `{...obj}` |
| 10 | Garbage Collection | 2:00:00 | Short note: automatic memory management |
| 11 | The Built-in Math Object | 2:00:28 | `Math.random`, `round`, `max`, `min`, `floor`, `ceil` |
| 12 | String Methods | 2:03:19 | `length`, `includes`, `startsWith`, `indexOf`, `replace`, `toUpperCase`, `trim`, `split`, escape chars |
| 13 | Template Literals | 2:08:52 | Backticks, `${}`, multi-line strings |
| 14 | The Date Object | 2:10:58 | `new Date()`, specific date, getters, `toISOString` |
| 15 | Summary of Objects | 2:13:12 | Recap file |

Examples from the video: a `dog` object (name, breed, age, weight in pounds) with a method; copy-pasting a second dog (`anotherDog`, "Marley", chocolate lab, 3, 60 lb) to show code duplication; a `getDog(name, breed, age, weightInPounds)` factory function; a `Dog` constructor function (PascalCase, noun name, uses `this`, called with `new`).
Exercise ideas (not from the video, label them "extra"): `showObject(obj)` that prints every key/value; a `Post` object; comparing two objects by value vs reference.

### Module 5 — Arrays (2:14:03–3:01:21) → `05-arrays/`

| # | Topic | Time | Generate |
|---|-------|------|----------|
| 1 | Introduction to Arrays | 2:14:03 | Recap of arrays |
| 2 | Adding Elements | 2:14:39 | `push`, `unshift`, `splice` |
| 3 | Finding Elements (Primitives) | 2:17:34 | `indexOf`, `lastIndexOf`, `includes` |
| 4 | Finding Elements (Reference Types) | 2:21:13 | `find`, `findIndex` with callbacks |
| 5 | Arrow Functions | 2:23:40 | `x => x * 2`, rewriting callbacks |
| 6 | Removing Elements | 2:26:16 | `pop`, `shift`, `splice` |
| 7 | Emptying an Array | 2:29:06 | `arr = []`, `arr.length = 0`, `splice(0)` |
| 8 | Combining and Slicing Arrays | 2:31:25 | `concat`, `slice` |
| 9 | Spread Operator | 2:33:15 | `[...a, ...b]`, copying |
| 10 | Iterating an Array | 2:34:48 | `for...of`, `forEach` |
| 11 | Joining Arrays | 2:36:44 | `join`, `split`, building URL slugs |
| 12 | Sorting Arrays | 2:41:19 | `sort`, `reverse`, sorting objects with a compare function |
| 13 | Testing the Elements of an Array | 2:46:06 | `every`, `some` |
| 14 | Filtering an Array | 2:50:12 | `filter` |
| 15 | Mapping an Array | 2:53:19 | `map`, mapping to objects, chaining `filter().map()` |
| 16 | Reducing an Array | 2:57:43 | `reduce` for sum and totals |

Examples from the video: `const numbers = [5, 4, 3, 2, 1]` (const arrays can still be mutated); `employees` array of `{ id, name }` objects with `find` and a predicate callback (`includes`/`indexOf` don't work on objects because each has its own memory address); `characters = ['c', 'd', 'b', 'a']` for `sort`/`reverse`; `[1, 2, 3, 4, 5, 6]` with `filter` for even numbers (callback = predicate returning true/false).
Exercise ideas (not from the video, label them "extra"): `arrayFromRange(min, max)`, `except(array, excluded)`, `countOccurrences`, `getMax`, movies list with filter/sort/map.

### Module 6 — Functions (3:01:21–end 3:35:37) → `06-functions/`

| # | Topic | Time | Generate |
|---|-------|------|----------|
| 1 | Function Declarations vs Expressions | 3:01:21 | Both forms, anonymous functions |
| 2 | Hoisting | 3:03:55 | Why declarations can be called early, expressions cannot |
| 3 | Arguments | 3:06:06 | The `arguments` object, variable-length sums |
| 4 | The Rest Operator | 3:09:29 | `...args` (modern replacement for `arguments`) |
| 5 | Default Parameters | 3:13:48 | `function interest(p, rate = 3.5, years = 5)` |
| 6 | Getters and Setters | 3:17:47 | `get fullName()`, `set fullName(v)` |
| 7 | Try and Catch | 3:21:59 | `try / catch / throw new Error`, input validation |
| 8 | Local vs Global Scope | 3:24:58 | Shadowing, block scope |
| 9 | Let vs Var | 3:28:03 | `var` is function-scoped and attaches to `window`; `let`/`const` are block-scoped |
| 10 | The `this` Keyword | 3:31:11 | Method vs function vs constructor, `this` in callbacks, `self`/arrow fix |

Examples from the video: a `course` object `{ name: 'JavaScript for beginners', duration: '3 hours' }`; logging with template literals (`${course.name} is ${course.duration}`); a `details` method using `this` that returns the same sentence; then turning it into a getter and adding a setter.
Exercise ideas (not from the video, label them "extra"): `sum(...items)`, a read-only getter, a `this`-inside-callback bug and its arrow-function fix.

### Modules 7–14 — Beyond the video (bridge to React / Next.js)

Not from the video; same lesson/exercise/solution + quiz pattern. Topic list = the subfolders of each module.

| # | Folder | Scope |
|---|--------|-------|
| 7 | `07-destructuring-and-spread/` | Array/object destructuring, defaults/renaming, params, object spread/rest, `?.`, `??` |
| 8 | `08-es-modules/` | Named/default exports, barrels, namespace imports, CommonJS vs ESM, dynamic `import()` (`.mjs`) |
| 9 | `09-async-javascript/` | Callbacks, promises, chaining, combinators, async/await, errors, sequential vs parallel, event loop |
| 10 | `10-fetch-and-json/` | JSON, `fetch` (offline via `data:` URLs), status/errors, POST, URLs/query params, tiny API client |
| 11 | `11-dom-and-events/` | Selecting/changing/creating elements, events, delegation, todo-list mini project (browser, no libs) |
| 12 | `12-typescript-basics/` | Annotations/inference, basic types, tuples, `any`/`unknown`/`never`, unions, aliases, functions, objects |
| 13 | `13-typescript-types-in-depth/` | Interfaces, intersections, narrowing, discriminated unions, generics, utility types, `keyof`/`typeof`, `satisfies` |
| 14 | `14-typescript-in-practice/` | Typing API responses/async/props-like objects, null checks, type imports, compiler errors, Payload-style generated types |

## Fidelity note

Topic order, timestamps, and the exercises marked "from the video" match the transcript. Anything marked "extra" is added practice. Strings, Date, and the remaining chapters were summarized from chapter titles; when generating those lessons, keep to the standard method lists above.

---

## Quiz rules

- 3 questions per topic, 5–10 per module.
- Mix: predict-the-output, spot-the-bug, "which is correct".
- Answers go in a collapsed `<details>` block right under each question.

Format:

```md
**Q1.** What does `typeof null` return?
- a) "null"
- b) "object"
- c) "undefined"

<details><summary>Answer</summary>b — a long-standing JS quirk.</details>
```

## Common beginner mistakes to cover

- `=` vs `==` vs `===`
- Forgetting `new` with constructor functions
- Mutating an object passed to a function
- `0.1 + 0.2 !== 0.3`
- `sort()` on numbers sorts as strings
- `this` lost inside callbacks
- Accidental infinite loops (missing increment)
- Using `var` and hitting hoisting surprises

## Capstone project (after Module 6)

Offer these options before building one:

1. **Todo list (CLI)** — array of objects, add/remove/toggle/filter, `map`/`filter`/`reduce`.
2. **Number guessing game** — `Math.random`, loops, `readline`.
3. **Mini bank account** — constructor + getters/setters, error handling with try/catch.
4. **Movie manager** — sort, filter, map, reduce over an array of objects.

Each project: folder, README with run steps, 50–100 lines of code, 3 extension ideas.

## Output style

- Plain English, no jargon without a one-line definition.
- Short answers. One-line summaries where possible.
- After generating files, list what was created and how to run the first one.

// Topic: Why modules

// 1. THE PROBLEM
// One giant file (or many <script> tags) shares ONE global scope.
// Two files that both declare `count` clash, and anything can change anything.

// 2. WHAT IS A MODULE?
// A module is just a file that chooses what to share (export)
// and what to borrow from other files (import).
import { increment, getCount } from './counter.mjs';

// 3. RUN IT
// Node only treats a file as a module when it ends in .mjs
// Run: node 08-es-modules/why-modules/lesson.mjs

// 4. EVERY MODULE HAS ITS OWN SCOPE
const count = 100; // does not clash with `count` inside counter.mjs
increment();
increment();
console.log(count);
console.log(getCount());
// Output: 100
// Output: 2

// 5. PRIVATE UNLESS EXPORTED
// `step` exists in counter.mjs but was never exported.
console.log(typeof step);
// Output: undefined

// 6. MODULES RUN IN STRICT MODE
// Top-level `this` is undefined (not a global object).
console.log(this);
// Output: undefined

// React/Next.js: every file is a module, so nothing leaks between files.

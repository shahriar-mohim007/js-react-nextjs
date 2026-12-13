// Topic: CommonJS vs ES Modules

// 1. TWO MODULE SYSTEMS
// CommonJS (old, Node's original):   ES Modules (modern, the JS standard):
//   const x = require('./x.cjs');      import x from './x.mjs';
//   module.exports = { a };            export const a = 1;
// Tell them apart: require/module.exports = CommonJS, import/export = ESM.

// 2. KEY DIFFERENCES
// - ESM is static: imports are read first, so tools can drop unused code.
// - ESM works in browsers and Node; CommonJS only in Node.
// - ESM is async-friendly: top-level await, dynamic import().
// - Node picks by extension: .mjs = ESM, .cjs = CommonJS.

// 3. ESM CAN IMPORT CommonJS (module.exports becomes the default import)
import legacy from './legacy.cjs';

console.log(legacy.add(2, 3));
console.log(legacy.label);
// Output: 5
// Output: legacy

// 4. ESM HAS NO require / module
console.log(typeof require, typeof module);
// Output: undefined undefined

// 5. ESM-ONLY EXTRA: import.meta
console.log(import.meta.url.endsWith('lesson.mjs'));
// Output: true

// 6. WHY NEXT.JS USES ESM
// React and Next.js code is written with import/export: it is the standard,
// bundlers can tree-shake it, and it matches what browsers understand.
// Also run: node 08-es-modules/commonjs-vs-esm/commonjs-example.cjs

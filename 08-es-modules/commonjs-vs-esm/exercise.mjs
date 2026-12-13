// EXERCISE: CommonJS vs ES Modules
// Solve the TODOs below. Run with: node 08-es-modules/commonjs-vs-esm/exercise.mjs
// Helper: ./exercise-legacy.cjs (CommonJS, uses module.exports)

// TODO 1: Import the CommonJS file as 'legacy' (default import) and print legacy.multiply(3, 4)
// Expected output:
// 12

// TODO 2: This is an ES module, so 'require' does not exist. Print typeof require
// Expected output:
// undefined

// TODO 3: Rewrite this CommonJS line as ESM, then print typeof readFileSync
//   const { readFileSync } = require('node:fs');
// Expected output:
// function

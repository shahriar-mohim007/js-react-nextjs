// EXERCISE: Dynamic import
// Solve the TODOs below. Run with: node 08-es-modules/dynamic-import/exercise.mjs
// Helpers: ./exercise-helpers.mjs (double, logs on load), ./exercise-chart.mjs (default export)
// Use 'await import(...)', not a static import.

// TODO 1: Load './exercise-helpers.mjs' with await import() and print helpers.double(21)
// Expected output:
// helpers loaded
// 42

// TODO 2: Only if 'needChart' is true, load './exercise-chart.mjs' and print chart('sales')
// (the default export is on .default)
const needChart = true;
// Expected output:
// chart: sales

// TODO 3: Wrap await import('./nope.mjs') in try/catch. In the catch, print 'could not load'
// Expected output:
// could not load

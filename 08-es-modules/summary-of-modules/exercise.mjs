// EXERCISE: Summary of modules
// Solve the TODOs below. Run with: node 08-es-modules/summary-of-modules/exercise.mjs
// Barrel: ./exercise-helpers.mjs (exports: stock, inStock, label). Lazy module: ./summary.mjs

// TODO 1: Import { stock, inStock } and 'label' (rename it to 'makeLabel') from the barrel.
// Print inStock(stock).map(makeLabel)
// Expected output:
// [ 'apple x3', 'plum x5' ]

// TODO 2: Import everything from the barrel as 'inv' and print Object.keys(inv)
// Expected output:
// [ 'inStock', 'label', 'stock' ]

// TODO 3: Dynamically import './summary.mjs' and print summary(inStock(stock))
// (default export is on .default)
// Expected output:
// 2 available

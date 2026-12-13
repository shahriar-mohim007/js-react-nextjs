// EXERCISE: Re-exporting and barrel files
// Solve the TODOs below. Run with: node 08-es-modules/re-exporting-barrel-files/exercise.mjs
// The barrel is ./tools/index.mjs (it re-exports hammer.mjs and saw.mjs). Read it first.

// TODO 1: Import { hammer, saw } from './tools/index.mjs' and print hammer() and saw()
// Expected output:
// bang
// zzz

// TODO 2: Import 'hammerWeight' from the same barrel and print it
// Expected output:
// 2

// TODO 3: Import everything from the barrel as 'tools' and print Object.keys(tools)
// Expected output:
// [ 'hammer', 'hammerWeight', 'saw' ]

// Topic: A tiny CommonJS file (.cjs)
// Run: node 08-es-modules/commonjs-vs-esm/commonjs-example.cjs

const { add, label } = require('./legacy.cjs');

console.log(label, add(2, 3));
console.log(typeof require, typeof module);
// Output: legacy 5
// Output: function object

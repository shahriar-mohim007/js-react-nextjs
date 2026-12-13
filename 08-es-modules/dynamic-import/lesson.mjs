// Topic: Dynamic import

// 1. STATIC import RUNS FIRST, AT THE TOP. DYNAMIC import() RUNS WHEN YOU CALL IT.
// import() returns a Promise, so use await (top-level await is fine in .mjs).
console.log('before');
const heavy = await import('./heavy.mjs');
console.log('after');
console.log(heavy.crunch(6));
// Output: before
// Output: heavy loaded
// Output: after
// Output: 36

// 2. A MODULE LOADS ONCE: importing again is instant and does not re-run it
const again = await import('./heavy.mjs');
console.log(again === heavy);
// Output: true

// 3. A DEFAULT EXPORT ARRIVES AS .default
const { default: drawChart } = await import('./chart.mjs');
console.log(drawChart('Sales'));
// Output: Chart: Sales

// 4. LOAD ONLY WHEN NEEDED, AND HANDLE FAILURE
try {
  await import('./missing.mjs');
} catch (error) {
  console.log(error.code);
}
// Output: ERR_MODULE_NOT_FOUND

// 5. LAZY LOADING IDEA
// Load big code only when the user needs it, so the first page loads faster.
// Next.js wraps this idea in dynamic():
//   import dynamic from 'next/dynamic';
//   const Chart = dynamic(() => import('./Chart'));

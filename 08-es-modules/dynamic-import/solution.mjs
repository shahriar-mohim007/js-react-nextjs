// SOLUTION: Dynamic import

// SOLUTION 1: the helper runs (and logs) only when import() is called
const helpers = await import('./exercise-helpers.mjs');
console.log(helpers.double(21));
// Output:
// helpers loaded
// 42

// SOLUTION 2: load conditionally; default export is on .default
const needChart = true;
if (needChart) {
  const { default: chart } = await import('./exercise-chart.mjs');
  console.log(chart('sales'));
}
// Output: chart: sales

// SOLUTION 3: a missing file rejects the promise
try {
  await import('./nope.mjs');
} catch (error) {
  console.log('could not load');
}
// Output: could not load

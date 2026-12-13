// Topic: try, catch, finally and throw new Error

// 1. CATCH A BUILT-IN ERROR
// The program keeps running instead of crashing.
try {
  console.log(missing); // 'missing' was never declared
} catch (error) {
  console.log(error.name + ': ' + error.message);
}
// Output: ReferenceError: missing is not defined

// 2. THROW YOUR OWN ERROR (input validation)
function setDuration(hours) {
  if (typeof hours !== 'number') {
    throw new Error('Hours must be a number');
  }
  return `${hours} hours`;
}
try {
  console.log(setDuration('three'));
} catch (error) {
  console.log(error.message);
}
// Output: Hours must be a number

// 3. NO ERROR MEANS THE CATCH BLOCK IS SKIPPED
try {
  console.log(setDuration(3));
} catch (error) {
  console.log(error.message);
}
// Output: 3 hours

// 4. FINALLY ALWAYS RUNS
try {
  setDuration(null);
} catch (error) {
  console.log('caught');
} finally {
  console.log('done');
}
// Output: caught
// Output: done

// SOLUTION: Try and catch

// SOLUTION 1: Throw on divide by zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}
try {
  divide(10, 0);
} catch (error) {
  console.log(error.message);
}
// Output: Cannot divide by zero

// SOLUTION 2: Valid input
try {
  console.log(divide(10, 2));
} catch (error) {
  console.log(error.message);
}
// Output: 5

// SOLUTION 3: finally
function setAge(age) {
  if (age < 0) {
    throw new Error('Age cannot be negative');
  }
  return age;
}
try {
  setAge(-1);
} catch (error) {
  console.log(error.message);
} finally {
  console.log('done');
}
// Output:
// Age cannot be negative
// done

// SOLUTION: Constants

// SOLUTION 1: Declare and print a constant
const APP_NAME = 'Todo App';
console.log(APP_NAME);
// Output: Todo App

// SOLUTION 2: Try to reassign (causes error)
const MAX_TASKS = 50;
// MAX_TASKS = 100; // ❌ TypeError: Assignment to constant variable.
console.log(MAX_TASKS);
// Output: 50

// SOLUTION 3: Declare birth year constant
const BIRTH_YEAR = 1995;
// BIRTH_YEAR = 1990; // ❌ Would cause error, so commented out
console.log(BIRTH_YEAR);
// Output: 1995

// SOLUTION 4: Website constants
const SITE_NAME = 'My Portfolio';
const SITE_URL = 'https://mysite.com';
const MAX_PROJECTS = 12;
console.log(`${SITE_NAME} (${SITE_URL}) - Max projects: ${MAX_PROJECTS}`);
// Output: My Portfolio (https://mysite.com) - Max projects: 12

// SOLUTION 5: Config object - modify properties
const config = {
  debug: true,
  timeout: 5000,
  version: '1.0'
};
config.debug = false; // ✅ Can modify object properties
console.log(config);
// Output: { debug: false, timeout: 5000, version: '1.0' }

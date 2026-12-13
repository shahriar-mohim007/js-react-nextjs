// EXERCISE: Optional Chaining and Nullish
// Solve the TODOs below. Run with: node 07-destructuring-and-spread/optional-chaining-and-nullish/exercise.js

const user = { profile: null };
const config = { retries: 0 };
const handlers = { onSave() { return 'saved'; } };

// TODO 1: Print user.profile.bio safely (must not throw).
// Expected output: undefined

// TODO 2: Print config.retries, falling back to 3 only if it is null/undefined.
// Expected output: 0

// TODO 3: Call handlers.onSave and handlers.onDelete safely. Print both results in one log.
// Expected output: saved undefined

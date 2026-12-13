// SOLUTION: Optional Chaining and Nullish

const user = { profile: null };
const config = { retries: 0 };
const handlers = { onSave() { return 'saved'; } };

// SOLUTION 1
console.log(user.profile?.bio);
// Output: undefined

// SOLUTION 2
console.log(config.retries ?? 3);
// Output: 0

// SOLUTION 3
console.log(handlers.onSave?.(), handlers.onDelete?.());
// Output: saved undefined

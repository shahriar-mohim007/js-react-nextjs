// Topic: Renaming and defaults - { oldName: newName } and { key = fallback }

const dog = { name: 'Buddy', breed: 'Golden Retriever', age: 3 };

// 1. RENAME: AVOIDS NAME CLASHES
const user = { name: 'Sam' };
const post = { name: 'Intro' };
const { name: userName } = user;
const { name: postTitle } = post;
console.log(userName, postTitle);
// Output: Sam Intro

// 2. DEFAULT VALUE: USED WHEN THE KEY IS MISSING (undefined)
const { weight = 0, breed = 'Unknown' } = dog;
console.log(weight, breed);
// Output: 0 Golden Retriever

// 3. RENAME AND DEFAULT TOGETHER: { key: newName = fallback }
const { weight: weightInPounds = 50 } = dog;
console.log(weightInPounds);
// Output: 50

// 4. NULL IS NOT undefined, SO THE DEFAULT IS NOT USED
const { size = 5 } = { size: null };
console.log(size);
// Output: null

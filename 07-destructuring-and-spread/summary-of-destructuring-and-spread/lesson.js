// Topic: Summary of destructuring and spread - one-page recap

// CHEAT SHEET
// const [a, b, ...others] = arr          arrays: by position, skip with commas
// const { x, y } = obj                   objects: by name, order does not matter
// const { x: newName, y = 0 } = obj      rename and default
// const { a: { b } } = obj               nested (keep it to 2 levels)
// function Card({ title, price = 0 })    destructure parameters (React props)
// { ...a, ...b }  /  [...a, ...b]        merge/copy (shallow), later wins
// const { id, ...rest } = obj            rest: everything except id
// obj?.key  obj?.[i]  fn?.()             safe access
// value ?? fallback                      default only for null/undefined

const response = {
  status: 200,
  data: { user: { id: 1, name: 'Sara', email: null }, tags: ['js', 'react', 'next'] },
};

// 1. ARRAY DESTRUCTURING + REST
const [tagFirst, ...tagRest] = response.data.tags;
console.log(tagFirst, tagRest);
// Output: js [ 'react', 'next' ]

// 2. NESTED + RENAME + DEFAULT
const { status, data: { user: { name: userName, role = 'guest' } } } = response;
console.log(status, userName, role);
// Output: 200 Sara guest

// 3. DESTRUCTURED PARAMETERS
function Profile({ user, tags = [] }) {
  return `${user.name} has ${tags.length} tags`;
}
console.log(Profile(response.data));
// Output: Sara has 3 tags

// 4. OBJECT REST + SPREAD
const { id, ...userRest } = response.data.user;
console.log(id, userRest);
// Output: 1 { name: 'Sara', email: null }
console.log({ ...userRest, email: 'a@b.com' });
// Output: { name: 'Sara', email: 'a@b.com' }

// 5. ?. AND ??
console.log(response.data.user.email ?? 'no email', response.data.settings?.theme ?? 'light');
// Output: no email light

// SOLUTION: What is JSON

// SOLUTION 1: stringify
const post = { title: 'Hello', likes: 5 };
console.log(JSON.stringify(post));
// Output: {"title":"Hello","likes":5}

// SOLUTION 2: parse
const text = '{"slug":"nhl","limit":3}';
const params = JSON.parse(text);
console.log(params.slug, params.limit + 1);
// Output: nhl 4

// SOLUTION 3: pretty print
console.log(JSON.stringify(post, null, 2));
// Output:
// {
//   "title": "Hello",
//   "likes": 5
// }

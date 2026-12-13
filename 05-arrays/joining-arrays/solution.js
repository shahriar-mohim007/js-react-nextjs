// SOLUTION: Joining Arrays

const words = ['Hello', 'JavaScript'];

// SOLUTION 1
console.log(words.join(' '));
// Output: Hello JavaScript

// SOLUTION 2
console.log('a,b,c'.split(','));
// Output: [ 'a', 'b', 'c' ]

// SOLUTION 3
const slug = 'My First Post'.toLowerCase().split(' ').join('-');
console.log(slug);
// Output: my-first-post

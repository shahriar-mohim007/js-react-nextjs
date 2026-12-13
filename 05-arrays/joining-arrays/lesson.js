// Topic: Joining arrays - join and split

const characters = ['c', 'd', 'b', 'a'];

// 1. JOIN TURNS AN ARRAY INTO A STRING (DEFAULT SEPARATOR IS A COMMA)
console.log(characters.join());
// Output: c,d,b,a

// 2. CHOOSE YOUR OWN SEPARATOR
console.log(characters.join(' - '));
// Output: c - d - b - a

// 3. SPLIT TURNS A STRING INTO AN ARRAY
console.log('a-b-c'.split('-'));
// Output: [ 'a', 'b', 'c' ]

// 4. SPLIT + JOIN = A URL SLUG
const title = 'JavaScript for beginners';
const slug = title.toLowerCase().split(' ').join('-');
console.log(slug);
// Output: javascript-for-beginners

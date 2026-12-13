// SOLUTION: Renaming and Defaults

// SOLUTION 1
const user = { name: 'Sam' };
const post = { name: 'Intro' };
const { name: userName } = user;
const { name: postTitle } = post;
console.log(userName, postTitle);
// Output: Sam Intro

// SOLUTION 2
const settings = { theme: 'dark' };
const { theme, fontSize = 16 } = settings;
console.log(theme, fontSize);
// Output: dark 16

// SOLUTION 3
const product = { title: 'Mug' };
const { title: productTitle, price: cost = 5 } = product;
console.log(productTitle, cost);
// Output: Mug 5

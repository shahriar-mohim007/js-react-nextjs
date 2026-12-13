// EXERCISE: Object Spread and Rest
// Solve the TODOs below. Run with: node 07-destructuring-and-spread/object-spread-and-rest/exercise.js

const defaults = { theme: 'light', size: 12 };
const custom = { size: 16 };
const product = { id: 1, title: 'Mug', price: 5 };

// TODO 1: Merge defaults and custom so custom wins. Print the result.
// Expected output: { theme: 'light', size: 16 }

// TODO 2: Copy product with price 6 (do not change the original).
// Print product.price and the copy's price.
// Expected output: 5 6

// TODO 3: Use rest to take id out of product and keep the rest in `rest`. Print rest.
// Expected output: { title: 'Mug', price: 5 }

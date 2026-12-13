// SOLUTION: Object Spread and Rest

const defaults = { theme: 'light', size: 12 };
const custom = { size: 16 };
const product = { id: 1, title: 'Mug', price: 5 };

// SOLUTION 1
console.log({ ...defaults, ...custom });
// Output: { theme: 'light', size: 16 }

// SOLUTION 2
const pricier = { ...product, price: 6 };
console.log(product.price, pricier.price);
// Output: 5 6

// SOLUTION 3
const { id, ...rest } = product;
console.log(rest);
// Output: { title: 'Mug', price: 5 }

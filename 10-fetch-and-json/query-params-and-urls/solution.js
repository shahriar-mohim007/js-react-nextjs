// SOLUTION: Query params and URLs

// SOLUTION 1: parse
const address = 'https://shop.example.com/products?page=2&sort=price';
const parsed = new URL(address);
console.log(parsed.pathname);
console.log(parsed.searchParams.get('page'));
// Output:
// /products
// 2

// SOLUTION 2: build
const url = new URL('/search', 'https://shop.example.com');
url.searchParams.set('q', 'red shoes');
url.searchParams.set('limit', 5);
console.log(url.href);
// Output: https://shop.example.com/search?q=red+shoes&limit=5

// SOLUTION 3: reusable helper
function buildUrl(base, path, params) {
  const result = new URL(path, base);
  for (const [key, value] of Object.entries(params)) {
    result.searchParams.set(key, value);
  }
  return result.href;
}
console.log(buildUrl('https://api.example.com', '/odds', { slugs: 'nhl', limit: 3 }));
// Output: https://api.example.com/odds?slugs=nhl&limit=3

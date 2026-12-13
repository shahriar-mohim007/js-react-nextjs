// EXERCISE: Query params and URLs
// Solve the TODOs below. Run with: node 10-fetch-and-json/query-params-and-urls/exercise.js

// TODO 1: Parse this URL and print its pathname and the value of the 'page' param
const address = 'https://shop.example.com/products?page=2&sort=price';
// Expected output:
// /products
// 2

// TODO 2: Build a URL from base 'https://shop.example.com' and path '/search'
// Add params q='red shoes' and limit=5 using searchParams.set, then print url.href
// Expected output: https://shop.example.com/search?q=red+shoes&limit=5

// TODO 3: Write 'buildUrl(base, path, params)' that returns the full URL string
// params is a plain object. Print buildUrl('https://api.example.com', '/odds', { slugs: 'nhl', limit: 3 })
// Expected output: https://api.example.com/odds?slugs=nhl&limit=3

// Topic: Query params and URLs (URL, URLSearchParams, encoding)

// 1. URL SPLITS A URL INTO PARTS
const url = new URL('https://api.example.com/v1/odds?slugs=nhl&limit=3');
console.log(url.hostname);
console.log(url.pathname);
console.log(url.search);
// Output:
// api.example.com
// /v1/odds
// ?slugs=nhl&limit=3

// 2. READ PARAMS (values are always strings)
console.log(url.searchParams.get('limit'), typeof url.searchParams.get('limit'));
console.log(url.searchParams.get('missing'));
// Output:
// 3 string
// null

// 3. BUILD A URL SAFELY: base + path, then add params
const built = new URL('/v1/odds', 'https://api.example.com');
built.searchParams.set('slugs', 'nhl');
built.searchParams.set('limit', 3);
console.log(built.href);
// Output: https://api.example.com/v1/odds?slugs=nhl&limit=3
built.searchParams.append('slugs', 'nba'); // append = repeat a key
console.log(built.search);
// Output: ?slugs=nhl&limit=3&slugs=nba

// 4. ENCODING: special characters are escaped for you
console.log(new URLSearchParams({ q: 'new york & co' }).toString());
// Output: q=new+york+%26+co
// String concatenation would break: '?q=' + 'new york & co' -> the & splits the value
console.log(encodeURIComponent('a b/c'));
// Output: a%20b%2Fc

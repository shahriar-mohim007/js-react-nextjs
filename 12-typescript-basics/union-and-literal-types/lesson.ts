// Topic: Union and literal types - "this OR that", and exact allowed values

// 1. UNION TYPE: A | B (a union = one of several types)
let id: string | number = 5;
id = 'abc-1'; // fine, string is allowed too
console.log(id);
// Output: abc-1

let flag: string | number = 1;
// @ts-expect-error boolean is neither string nor number
flag = true;
console.log(flag);
// Output: true

// 2. NARROWING WITH typeof
// Inside each branch TS knows which type you have.
function formatId(value: string | number): string {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  return value.toFixed(2);
}
console.log(formatId('ab12'), formatId(7));
// Output: AB12 7.00

// 3. LITERAL TYPES: ONLY THESE EXACT VALUES
type Method = 'GET' | 'POST';
function request(method: Method, url: string): string {
  return `${method} ${url}`;
}
console.log(request('GET', '/dogs'));
// Output: GET /dogs
// @ts-expect-error 'DELETE' is not in the Method union
console.log(request('DELETE', '/dogs'));
// Output: DELETE /dogs

// 4. UNIONS WITH null (very common in Next.js/Payload code)
function greet(name: string | null): string {
  return name === null ? 'Hello, friend' : `Hello, ${name}`;
}
console.log(greet(null), '|', greet('Sam'));
// Output: Hello, friend | Hello, Sam

const mixed: (string | number)[] = [1, 'two', 3];
console.log(mixed);
// Output: [ 1, 'two', 3 ]

# Module 10 — Fetch and JSON Quiz

## What is JSON

**Q1.** Which one is valid JSON text?
- a) `{name: 'Rex'}`
- b) `{"name": "Rex"}`
- c) `{'name': 'Rex'}`

<details><summary>Answer</summary>b — JSON needs double-quoted keys and double-quoted strings.</details>

**Q2.** What does this print?
```js
const text = JSON.stringify({ a: 1 });
console.log(typeof text);
```
- a) "object"
- b) "string"
- c) "json"

<details><summary>Answer</summary>b — `JSON.stringify` returns plain text (a string).</details>

**Q3.** Which call turns the text `'{"id":1}'` into an object?
- a) `JSON.parse(text)`
- b) `JSON.stringify(text)`
- c) `Object.parse(text)`

<details><summary>Answer</summary>a — `parse` goes text to object; `stringify` goes the other way.</details>

## JSON Pitfalls

**Q1.** What does this print?
```js
console.log(JSON.stringify({ a: 1, b: undefined }));
```
- a) `{"a":1,"b":undefined}`
- b) `{"a":1}`
- c) `{"a":1,"b":null}`

<details><summary>Answer</summary>b — `undefined` and function values are dropped from objects.</details>

**Q2.** What is the type of `when` after this round-trip?
```js
const copy = JSON.parse(JSON.stringify({ when: new Date() }));
console.log(typeof copy.when);
```
- a) "object"
- b) "string"
- c) "date"

<details><summary>Answer</summary>b — JSON has no Date type, so the Date becomes an ISO string.</details>

**Q3.** What happens with `JSON.parse("{'a': 1}")`?
- a) It returns `{ a: 1 }`
- b) It returns `null`
- c) It throws a SyntaxError

<details><summary>Answer</summary>c — single quotes are invalid JSON, so wrap `parse` in try/catch.</details>

## Fetch Basics

**Q1.** What does `fetch(url)` return?
- a) The JSON data
- b) A promise that resolves to a Response
- c) A string

<details><summary>Answer</summary>b — you must await it to get the Response, then read the body.</details>

**Q2.** Which is the correct way to get the data?
- a) `const data = await fetch(url).json();`
- b) `const data = await (await fetch(url)).json();`
- c) `const data = fetch(url).data;`

<details><summary>Answer</summary>b — two awaits: one for the Response, one for `response.json()`.</details>

**Q3.** What does this print?
```js
const response = await fetch('data:application/json,{"x":1}');
console.log(typeof response.json());
```
- a) "object" (a Promise is an object)
- b) "number"
- c) "string"

<details><summary>Answer</summary>a — `response.json()` returns a Promise, so you need `await` to get `{ x: 1 }`.</details>

## Response Status and Errors

**Q1.** Does `fetch` reject its promise on a 404 response?
- a) Yes, always
- b) No, only on network errors
- c) Only for 500 errors

<details><summary>Answer</summary>b — a 404 still resolves; check `response.ok` yourself.</details>

**Q2.** Which status makes `response.ok` true?
- a) 200
- b) 404
- c) 500

<details><summary>Answer</summary>a — `ok` is true for any status from 200 to 299.</details>

**Q3.** Spot the bug.
```js
const response = await fetch(url);
const data = await response.json();
console.log(data);
```
- a) Missing `response.ok` check, so an error body is treated as data
- b) `json()` must not be awaited
- c) `fetch` needs `new`

<details><summary>Answer</summary>a — without `if (!response.ok)`, a 404 or 500 body flows on as if it worked.</details>

## Sending Data (POST)

**Q1.** Which option holds the JSON text to send?
- a) `data`
- b) `body`
- c) `json`

<details><summary>Answer</summary>b — `body: JSON.stringify(payload)`.</details>

**Q2.** Which header tells the server the body is JSON?
- a) `{ 'Accept': 'json' }`
- b) `{ 'Content-Type': 'application/json' }`
- c) `{ 'Type': 'json' }`

<details><summary>Answer</summary>b — without it fetch sends `text/plain` for a string body.</details>

**Q3.** Spot the bug.
```js
fetch(url, { method: 'POST', body: { name: 'Alice' } });
```
- a) Wrong method name
- b) The object is not stringified, so it is sent as "[object Object]"
- c) Nothing, it works

<details><summary>Answer</summary>b — always use `JSON.stringify` on the body.</details>

## Query Params and URLs

**Q1.** What does this print?
```js
const url = new URL('https://api.example.com/odds');
url.searchParams.set('limit', 3);
console.log(url.href);
```
- a) `https://api.example.com/odds?limit=3`
- b) `https://api.example.com/odds`
- c) `https://api.example.com/odds&limit=3`

<details><summary>Answer</summary>a — `searchParams.set` adds `?key=value` for you.</details>

**Q2.** What does `new URL(path).searchParams.get('page')` return for `?page=2`?
- a) The number 2
- b) The string "2"
- c) `undefined`

<details><summary>Answer</summary>b — query values are always strings; missing keys give `null`.</details>

**Q3.** Why use `URLSearchParams` instead of gluing strings?
- a) It encodes special characters like `&` and spaces safely
- b) It is faster
- c) It sends the request

<details><summary>Answer</summary>a — `'?q=' + 'a & b'` breaks the query; `URLSearchParams` escapes it.</details>

## Building a Tiny API Client

**Q1.** What is the main benefit of a `createClient(baseUrl)` helper?
- a) Base URL, headers and error handling live in one place
- b) It makes requests faster
- c) It removes the need for a server

<details><summary>Answer</summary>a — every call reuses the same setup and error rules.</details>

**Q2.** The API replies `{ "success": true, "data": [1, 2], "message": "OK" }`. What should `client.get()` return?
- a) The whole reply
- b) `[1, 2]`
- c) `"OK"`

<details><summary>Answer</summary>b — the client unwraps `data.data` so callers get just the data.</details>

**Q3.** Where should the client throw for a 400 response?
- a) Never, return the error body
- b) After checking `!response.ok`, throw an Error with the server message
- c) Before calling `fetch`

<details><summary>Answer</summary>b — fetch will not reject for you, so the client turns HTTP errors into thrown Errors.</details>

## Summary of Fetch and JSON

**Q1.** Put the steps in order for a safe GET.
- a) `json()`, `fetch`, check `ok`
- b) `fetch`, check `ok`, `json()`
- c) check `ok`, `fetch`, `json()`

<details><summary>Answer</summary>b — you can only check `ok` after fetch, and read the body after that.</details>

**Q2.** Which error does `fetch` reject for?
- a) 404 Not Found
- b) 500 Server Error
- c) Server unreachable (network error)

<details><summary>Answer</summary>c — HTTP error statuses resolve normally; only network failures reject.</details>

**Q3.** What does this print?
```js
const body = { success: true, data: { id: 9 } };
console.log(body.data.id);
```
- a) 9
- b) `{ id: 9 }`
- c) `true`

<details><summary>Answer</summary>a — `body.data` is the inner object, `.id` reads 9. This is the `data.data` pattern.</details>

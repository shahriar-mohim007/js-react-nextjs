// Topic: fetch basics (promise of a Response, then response.json())

// Offline trick: a 'data:' URL holds the JSON itself, so no server is needed.
const url = 'data:application/json,{"id":1,"name":"Alice"}';

async function main() {
  // 1. fetch RETURNS A PROMISE
  const promise = fetch(url);
  console.log(promise instanceof Promise);
  // Output: true

  // 2. STEP ONE: await the Response (headers arrived)
  const response = await promise;
  console.log(response.status, response.ok);
  // Output: 200 true

  // 3. STEP TWO: await response.json() (body read and parsed)
  const data = await response.json();
  console.log(data.name);
  // Output: Alice

  // 4. SAME THING WITH .then
  const name = await fetch(url)
    .then((res) => res.json())
    .then((json) => json.name);
  console.log(name);
  // Output: Alice
}
main();

// Needs internet — optional: a real public API
// fetch('https://jsonplaceholder.typicode.com/todos/1')
//   .then((res) => res.json())
//   .then((todo) => console.log(todo.title));

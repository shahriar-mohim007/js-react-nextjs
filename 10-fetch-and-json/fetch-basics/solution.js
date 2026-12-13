// SOLUTION: fetch basics

const url = 'data:application/json,{"id":7,"title":"Learn fetch","tags":["js","api"]}';

async function main() {
  // SOLUTION 1: await the Response
  const response = await fetch(url);
  console.log(response.status);
  // Output: 200

  // SOLUTION 2: await the body
  const data = await response.json();
  console.log(data.title);
  // Output: Learn fetch

  // SOLUTION 3: read the array
  console.log(data.tags.length, data.tags[0]);
  // Output: 2 js
}
main();

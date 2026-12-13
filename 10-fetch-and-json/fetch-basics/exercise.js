// EXERCISE: fetch basics
// Solve the TODOs below. Run with: node 10-fetch-and-json/fetch-basics/exercise.js

const url = 'data:application/json,{"id":7,"title":"Learn fetch","tags":["js","api"]}';

async function main() {
  // TODO 1: await fetch(url) into 'response' and print response.status
  // Expected output: 200

  // TODO 2: await response.json() into 'data' and print data.title
  // Expected output: Learn fetch

  // TODO 3: print how many tags there are, and the first tag
  // Expected output: 2 js
}
main();

// SOLUTION: Response status and errors
const http = require('node:http');

// Helper: tiny local server so this runs offline. Port 0 = pick any free port.
function startServer(handler) {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, baseUrl: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

// Fake API: /user -> 200, anything else -> 404 with a JSON message
function handler(req, res) {
  const found = req.url === '/user';
  res.writeHead(found ? 200 : 404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(found ? { name: 'Alice' } : { message: 'No such page' }));
}

async function main() {
  const { server, baseUrl } = await startServer(handler);
  try {
    // SOLUTION 1
    const user = await fetch(`${baseUrl}/user`);
    console.log(user.ok, user.status);
    // Output: true 200

    // SOLUTION 2
    const nope = await fetch(`${baseUrl}/nope`);
    console.log('no rejection');
    console.log(nope.ok, nope.status);
    // Output:
    // no rejection
    // false 404

    // SOLUTION 3
    async function getJson(url) {
      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      return data;
    }
    try {
      await getJson(`${baseUrl}/nope`);
    } catch (error) {
      console.log(error.message);
    }
    // Output: No such page
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

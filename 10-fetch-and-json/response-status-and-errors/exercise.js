// EXERCISE: Response status and errors
// Solve the TODOs below. Run with: node 10-fetch-and-json/response-status-and-errors/exercise.js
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
    // TODO 1: fetch `${baseUrl}/user` and print response.ok and response.status
    // Expected output: true 200

    // TODO 2: fetch `${baseUrl}/nope` (NO try/catch needed) and print
    // 'no rejection', then response.ok and response.status
    // Expected output:
    // no rejection
    // false 404

    // TODO 3: write 'getJson(url)' that throws new Error(message) when !response.ok,
    // using the message from the JSON body. Call it on `${baseUrl}/nope` inside try/catch
    // and print error.message
    // Expected output: No such page
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

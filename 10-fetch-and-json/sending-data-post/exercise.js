// EXERCISE: Sending data with POST
// Solve the TODOs below. Run with: node 10-fetch-and-json/sending-data-post/exercise.js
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

// Fake API: echoes the method, Content-Type header and parsed JSON body back.
// Invalid JSON in the body -> 400.
function handler(req, res) {
  let raw = '';
  req.on('data', (chunk) => (raw += chunk));
  req.on('end', () => {
    res.setHeader('Content-Type', 'application/json');
    try {
      const body = JSON.parse(raw);
      res.end(JSON.stringify({ method: req.method, contentType: req.headers['content-type'], body }));
    } catch (error) {
      res.statusCode = 400;
      res.end(JSON.stringify({ message: 'Invalid JSON' }));
    }
  });
}

async function main() {
  const { server, baseUrl } = await startServer(handler);
  try {
    // TODO 1: POST { title: 'Hello', likes: 5 } as JSON to `${baseUrl}/posts`
    // Print data.method and data.contentType from the response JSON
    // Expected output: POST application/json

    // TODO 2: print data.body.title and data.body.likes + 1 from the same response
    // Expected output: Hello 6

    // TODO 3: POST the body WITHOUT JSON.stringify (just a plain object) and print the status
    // Expected output: 400
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

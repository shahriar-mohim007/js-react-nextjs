// SOLUTION: Sending data with POST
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
    // SOLUTION 1
    const response = await fetch(`${baseUrl}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Hello', likes: 5 }),
    });
    const data = await response.json();
    console.log(data.method, data.contentType);
    // Output: POST application/json

    // SOLUTION 2
    console.log(data.body.title, data.body.likes + 1);
    // Output: Hello 6

    // SOLUTION 3
    const bad = await fetch(`${baseUrl}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { title: 'Hello' },
    });
    console.log(bad.status);
    // Output: 400
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

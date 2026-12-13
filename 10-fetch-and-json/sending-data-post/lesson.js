// Topic: Sending data with POST (method, headers, body: JSON.stringify)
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
    // 1. THE CORRECT POST: method + header + stringified body
    const response = await fetch(`${baseUrl}/echo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Alice', age: 30 }),
    });
    const data = await response.json();
    console.log(data.method, data.contentType);
    console.log(data.body);
    // Output:
    // POST application/json
    // { name: 'Alice', age: 30 }

    // 2. FORGET THE HEADER: the server sees plain text, not JSON
    const noHeader = await fetch(`${baseUrl}/echo`, {
      method: 'POST',
      body: JSON.stringify({ name: 'Alice' }),
    });
    console.log((await noHeader.json()).contentType);
    // Output: text/plain;charset=UTF-8

    // 3. FORGET JSON.stringify: the object becomes "[object Object]"
    const noStringify = await fetch(`${baseUrl}/echo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { name: 'Alice' },
    });
    console.log(noStringify.status, (await noStringify.json()).message);
    // Output: 400 Invalid JSON
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

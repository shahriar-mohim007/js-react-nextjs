// Topic: Response status and errors (fetch does NOT reject on 404/500)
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

// Fake API: /ok -> 200, /missing -> 404, /boom -> 500
const routes = {
  '/ok': [200, { id: 1 }],
  '/missing': [404, { message: 'Not found' }],
  '/boom': [500, { message: 'Server error' }],
};
function handler(req, res) {
  const [status, body] = routes[req.url];
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function main() {
  const { server, baseUrl } = await startServer(handler);
  try {
    // 1. OK RESPONSE: ok is true for status 200-299
    const good = await fetch(`${baseUrl}/ok`);
    console.log(good.ok, good.status);
    // Output: true 200

    // 2. THE BIG PITFALL: a 404 does NOT make fetch reject
    const missing = await fetch(`${baseUrl}/missing`);
    console.log('fetch did not reject');
    console.log(missing.ok, missing.status);
    console.log((await missing.json()).message);
    // Output:
    // fetch did not reject
    // false 404
    // Not found

    // 3. SO CHECK response.ok YOURSELF AND THROW
    async function getJson(url) {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    }
    try {
      await getJson(`${baseUrl}/boom`);
    } catch (error) {
      console.log(error.message);
    }
    // Output: HTTP 500

    // 4. NETWORK ERROR: only this makes fetch reject (nothing listens on port 1)
    try {
      await fetch('http://127.0.0.1:1/');
    } catch (error) {
      console.log('Network error:', error.name);
    }
    // Output: Network error: TypeError
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

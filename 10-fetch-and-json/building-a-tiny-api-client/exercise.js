// EXERCISE: Building a tiny API client
// Solve the TODOs below. Run with: node 10-fetch-and-json/building-a-tiny-api-client/exercise.js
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

// Fake API. Every reply looks like { success, data, message }.
function handler(req, res) {
  let raw = '';
  req.on('data', (chunk) => (raw += chunk));
  req.on('end', () => {
    let status = 404;
    let payload = { success: false, data: null, message: 'Not found' };
    if (req.method === 'GET' && req.url === '/teams') {
      status = 200;
      payload = { success: true, data: ['Leafs', 'Bruins', 'Oilers'], message: 'OK' };
    } else if (req.method === 'POST' && req.url === '/teams') {
      const body = JSON.parse(raw);
      status = body.name ? 201 : 400;
      payload = body.name
        ? { success: true, data: { id: 4, name: body.name }, message: 'Created' }
        : { success: false, data: null, message: 'Name is required' };
    }
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload));
  });
}

// The client (given). Read it, then use it below.
function createClient(baseUrl, defaultHeaders = {}) {
  async function request(path, options = {}) {
    const response = await fetch(baseUrl + path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...defaultHeaders },
    });
    const payload = await response.json();
    if (!response.ok) {
      const error = new Error(payload.message);
      error.status = response.status;
      throw error;
    }
    return payload.data;
  }
  return {
    get: (path) => request(path),
    post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  };
}

async function main() {
  const { server, baseUrl } = await startServer(handler);
  try {
    const api = createClient(baseUrl);

    // TODO 1: GET '/teams' and print how many teams came back
    // Expected output: 3

    // TODO 2: POST { name: 'Canucks' } to '/teams' and print the new id
    // Expected output: 4

    // TODO 3: POST { name: '' } to '/teams' inside try/catch
    // Print error.status and error.message
    // Expected output: 400 Name is required
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

// SOLUTION: Building a tiny API client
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

// The client (given).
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

    // SOLUTION 1
    const teams = await api.get('/teams');
    console.log(teams.length);
    // Output: 3

    // SOLUTION 2
    const created = await api.post('/teams', { name: 'Canucks' });
    console.log(created.id);
    // Output: 4

    // SOLUTION 3
    try {
      await api.post('/teams', { name: '' });
    } catch (error) {
      console.log(error.status, error.message);
    }
    // Output: 400 Name is required
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

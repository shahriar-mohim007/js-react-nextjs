// Topic: Building a tiny API client (createClient with get/post, shared headers, error normalising)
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
    const url = new URL(req.url, 'http://localhost');
    let status = 404;
    let payload = { success: false, data: null, message: 'Not found' };
    if (req.headers['x-api-key'] !== 'secret') {
      status = 401;
      payload = { success: false, data: null, message: 'Bad API key' };
    } else if (req.method === 'GET' && url.pathname === '/odds') {
      const limit = Number(url.searchParams.get('limit'));
      status = 200;
      payload = { success: true, data: ['NHL', 'NBA', 'MLB'].slice(0, limit), message: 'OK' };
    } else if (req.method === 'POST' && url.pathname === '/bets') {
      const body = JSON.parse(raw);
      status = body.amount > 0 ? 201 : 400;
      payload = body.amount > 0
        ? { success: true, data: { id: 1, amount: body.amount }, message: 'Created' }
        : { success: false, data: null, message: 'Amount must be positive' };
    }
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload));
  });
}

// The client: base URL + shared headers + one place that handles errors.
function createClient(baseUrl, defaultHeaders = {}) {
  async function request(path, options = {}) {
    let response;
    try {
      response = await fetch(baseUrl + path, {
        ...options,
        headers: { 'Content-Type': 'application/json', ...defaultHeaders },
      });
    } catch (error) {
      throw new Error('Network error'); // network problem
    }
    const payload = await response.json().catch(() => null); // body may not be JSON
    if (!response.ok) {
      const error = new Error(payload?.message ?? `Request failed (${response.status})`);
      error.status = response.status; // HTTP problem
      throw error;
    }
    return payload.data; // unwrap { success, data, message }
  }
  return {
    get: (path) => request(path),
    post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  };
}

async function main() {
  const { server, baseUrl } = await startServer(handler);
  try {
    const api = createClient(baseUrl, { 'x-api-key': 'secret' });

    // 1. GET: we get data.data directly
    console.log(await api.get('/odds?limit=2'));
    // Output: [ 'NHL', 'NBA' ]

    // 2. POST: body is stringified for us
    console.log(await api.post('/bets', { amount: 10 }));
    // Output: { id: 1, amount: 10 }

    // 3. HTTP ERRORS become normal thrown Errors
    try {
      await api.post('/bets', { amount: -5 });
    } catch (error) {
      console.log(error.status, error.message);
    }
    // Output: 400 Amount must be positive

    // 4. SHARED HEADERS: a client with the wrong key fails
    try {
      await createClient(baseUrl).get('/odds?limit=1');
    } catch (error) {
      console.log(error.status, error.message);
    }
    // Output: 401 Bad API key
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

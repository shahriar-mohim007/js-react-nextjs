// Topic: Summary of fetch and JSON (recap + one full request flow)
const http = require('node:http');

// RECAP
// JSON      : text. JSON.stringify(obj) -> text, JSON.parse(text) -> obj. Invalid text throws.
// fetch     : await fetch(url) gives a Response, await response.json() gives the data.
// Status    : fetch only rejects on network errors. ALWAYS check response.ok.
// POST      : method: 'POST' + 'Content-Type': 'application/json' + body: JSON.stringify(x)
// URLs      : new URL(path, base) + url.searchParams.set(key, value). Never glue strings.
// Client    : wrap all of it once (createClient), unwrap { success, data, message } to data.

// Helper: tiny local server so this runs offline. Port 0 = pick any free port.
function startServer(handler) {
  return new Promise((resolve) => {
    const server = http.createServer(handler);
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, baseUrl: `http://127.0.0.1:${server.address().port}` });
    });
  });
}

// Fake API: GET /items?limit=N, POST /items { name }
const items = [{ id: 1, name: 'Pen' }, { id: 2, name: 'Cup' }, { id: 3, name: 'Hat' }];
function handler(req, res) {
  let raw = '';
  req.on('data', (chunk) => (raw += chunk));
  req.on('end', () => {
    const url = new URL(req.url, 'http://localhost');
    let status = 200;
    let payload;
    if (req.method === 'GET') {
      const limit = Number(url.searchParams.get('limit'));
      payload = { success: true, data: items.slice(0, limit), message: 'OK' };
    } else if (JSON.parse(raw).name) {
      status = 201;
      payload = { success: true, data: { id: 4, name: JSON.parse(raw).name }, message: 'Created' };
    } else {
      status = 400;
      payload = { success: false, data: null, message: 'Name is required' };
    }
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload));
  });
}

async function main() {
  const { server, baseUrl } = await startServer(handler);
  try {
    // 1. BUILD URL -> fetch -> check ok -> json -> read data.data
    const url = new URL('/items', baseUrl);
    url.searchParams.set('limit', 2);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const body = await response.json();
    console.log(body.data.map((item) => item.name));
    // Output: [ 'Pen', 'Cup' ]

    // 2. POST JSON, then handle the error case
    const post = await fetch(`${baseUrl}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '' }),
    });
    const result = await post.json();
    console.log(post.status, result.message);
    // Output: 400 Name is required
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

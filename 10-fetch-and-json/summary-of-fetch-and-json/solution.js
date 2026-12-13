// SOLUTION: Summary of fetch and JSON (combined)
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

async function postItem(baseUrl, item) {
  return fetch(`${baseUrl}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
}

async function main() {
  const { server, baseUrl } = await startServer(handler);
  try {
    // SOLUTION 1
    const url = new URL('/items', baseUrl);
    url.searchParams.set('limit', 3);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const list = await response.json();
    console.log(list.data.map((item) => item.name).join(', '));
    // Output: Pen, Cup, Hat

    // SOLUTION 2
    const created = await postItem(baseUrl, { name: 'Bag' });
    const createdBody = await created.json();
    console.log(created.status, createdBody.data.id);
    // Output: 201 4

    // SOLUTION 3
    const bad = await postItem(baseUrl, { name: '' });
    const badBody = await bad.json();
    if (!bad.ok) {
      console.log('Error: ' + badBody.message);
    }
    // Output: Error: Name is required
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

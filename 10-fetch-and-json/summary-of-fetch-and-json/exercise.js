// EXERCISE: Summary of fetch and JSON (combined)
// Solve the TODOs below. Run with: node 10-fetch-and-json/summary-of-fetch-and-json/exercise.js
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

async function main() {
  const { server, baseUrl } = await startServer(handler);
  try {
    // TODO 1: build `${baseUrl}/items` with URL + searchParams.set('limit', 3)
    // fetch it, check response.ok, and print the names joined with ', ' (read data.data)
    // Expected output: Pen, Cup, Hat

    // TODO 2: POST { name: 'Bag' } as JSON to `${baseUrl}/items`
    // Print the status and the new item's id (from data.data)
    // Expected output: 201 4

    // TODO 3: POST { name: '' } and, if !response.ok, print 'Error: ' + the message from the body
    // Expected output: Error: Name is required
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
main();

// PageTurn server: serves the frontend (public/) and a small JSON API (/api/...).
// Run from the pageturn/ folder:   node server/server.js
// Any URL can be slowed down with ?delay=ms   e.g. /js/config.js?delay=1500
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 4001;
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const books = require('./data/books.json');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': types['.json'], 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

// ---------- API ----------
function handleApi(req, res, url) {
  // GET /api/books
  if (req.method === 'GET' && url.pathname === '/api/books') {
    return sendJson(res, 200, books);
  }
  // GET /api/books/:id
  const match = url.pathname.match(/^\/api\/books\/(\d+)$/);
  if (req.method === 'GET' && match) {
    const book = books.find((b) => b.id === Number(match[1]));
    return book ? sendJson(res, 200, book) : sendJson(res, 404, { error: 'Book not found' });
  }
  return sendJson(res, 404, { error: 'Unknown API route' });
}

// ---------- Static files ----------
function handleStatic(req, res, url) {
  let filePath = path.normalize(path.join(PUBLIC_DIR, decodeURIComponent(url.pathname)));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  if (url.pathname.endsWith('/')) filePath = path.join(filePath, 'index.html');

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }
    res.writeHead(200, {
      'Content-Type': types[path.extname(filePath)] || 'application/octet-stream',
      'Cache-Control': 'no-store', // always re-download while learning
    });
    res.end(data);
  });
}

http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const delay = Number(url.searchParams.get('delay') || 0);

  setTimeout(() => {
    if (url.pathname.startsWith('/api/')) handleApi(req, res, url);
    else handleStatic(req, res, url);
  }, delay);
}).listen(PORT, () => console.log(`PageTurn running at http://localhost:${PORT}`));

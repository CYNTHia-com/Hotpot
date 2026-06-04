// Minimal static file server for the exported web build (dist-web).
// Supports clean URLs: /home -> home.html, and SPA fallback to index.html.
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'dist-web');
const port = Number(process.argv[2] || 8099);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function send(res, file) {
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';

  const candidates = [
    path.join(root, urlPath),
    path.join(root, urlPath + '.html'),
    path.join(root, urlPath, 'index.html'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return send(res, c);
  }
  // SPA fallback
  const fallback = path.join(root, 'index.html');
  if (fs.existsSync(fallback)) return send(res, fallback);
  res.writeHead(404);
  res.end('Not found: ' + urlPath);
});

server.listen(port, () => console.log(`static-server: serving ${root} on http://localhost:${port}`));

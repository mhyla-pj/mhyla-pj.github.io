import http from 'node:http';
import path from 'node:path';
import { readFile, realpath, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const project = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const root = await realpath(path.join(project, args.includes('dist') ? 'dist' : '.'));
const portArg = args.find(arg => arg.startsWith('--port='));
const port = Number(portArg?.split('=')[1] ?? 8000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('Port musi być liczbą od 1 do 65535.');
}
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png',
  '.ttf': 'font/ttf', '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
};
const allowed = new Set(['index.html', 'src', 'assets', 'vendor']);
const server = http.createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const url = new URL(request.url, 'http://localhost');
    const relative = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
    if (!allowed.has(relative.split('/')[0])) {
      response.writeHead(404).end('Nie znaleziono pliku.');
      return;
    }
    const candidate = path.resolve(root, relative);
    if (!candidate.startsWith(root + path.sep)) {
      response.writeHead(403).end();
      return;
    }
    const file = await realpath(candidate);
    if (!file.startsWith(root + path.sep) || !(await stat(file)).isFile()) {
      response.writeHead(404).end();
      return;
    }
    const content = await readFile(file);
    response.writeHead(200, {
      'Content-Type': types[path.extname(file)] ?? 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch {
    response.writeHead(404).end('Nie znaleziono pliku.');
  }
});
server.on('error', error => {
  console.error(`Nie można uruchomić serwera: ${error.message}`);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => {
  console.log(`Prezentacja: http://localhost:${port} (${path.basename(root)})`);
});

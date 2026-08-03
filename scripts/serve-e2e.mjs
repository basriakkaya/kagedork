import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const types = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
};
createServer((request, response) => {
  let path =
    decodeURIComponent((request.url ?? '/').split('?')[0] ?? '/').replace(
      /^\/kagedork/,
      '',
    ) || '/';
  path = normalize(path).replace(/^(\.\.[/\\])+/, '');
  let file = join(process.cwd(), 'dist', path);
  if (existsSync(file) && statSync(file).isDirectory())
    file = join(file, 'index.html');
  if (!existsSync(file)) file = join(process.cwd(), 'dist', '404.html');
  response.setHeader(
    'Content-Type',
    types[extname(file)] ?? 'application/octet-stream',
  );
  createReadStream(file).pipe(response);
}).listen(4321, '127.0.0.1');

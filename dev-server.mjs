// Servidor de desenvolvimento local. Usa apenas módulos nativos do Node.js.
// Edite os arquivos, salve e atualize a aba do navegador para ver o resultado.
import { createServer } from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import { dirname, extname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = await realpath(dirname(fileURLToPath(import.meta.url)));
const host = '127.0.0.1';
const port = Number(process.argv[2] || process.env.PORT || 5173);

if (!Number.isInteger(port) || port < 1024 || port > 65535) {
  console.error('Escolha uma porta entre 1024 e 65535. Exemplo: npm run dev -- 5174');
  process.exit(1);
}

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.otf': 'font/otf',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function belongsToProject(path) {
  const localPath = relative(root, path);
  return localPath !== '..' && !localPath.startsWith(`..${sep}`) && !isAbsolute(localPath);
}

function reply(response, status, message) {
  response.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(message);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    reply(response, 405, 'Método não permitido.');
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, `http://${host}:${port}`).pathname);
  } catch {
    reply(response, 400, 'Endereço inválido.');
    return;
  }

  const segments = pathname.split('/').filter(Boolean);
  if (pathname.includes('\\') || pathname.includes('\0') || segments.some(part => part.startsWith('.'))) {
    reply(response, 404, 'Arquivo não encontrado.');
    return;
  }

  const requestedFile = pathname === '/' ? 'index.html' : pathname.slice(1);
  const candidate = resolve(root, requestedFile);
  const type = contentTypes[extname(candidate).toLowerCase()];
  if (!type || !belongsToProject(candidate)) {
    reply(response, 404, 'Arquivo não encontrado.');
    return;
  }

  try {
    const actualFile = await realpath(candidate);
    if (!belongsToProject(actualFile) || !(await stat(actualFile)).isFile()) {
      reply(response, 404, 'Arquivo não encontrado.');
      return;
    }
    const data = await readFile(actualFile);
    response.writeHead(200, {
      'Content-Type': type,
      'Content-Length': data.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer'
    });
    response.end(request.method === 'HEAD' ? undefined : data);
  } catch (error) {
    const status = ['ENOENT', 'ENOTDIR', 'EACCES'].includes(error.code) ? 404 : 500;
    reply(response, status, status === 404 ? 'Arquivo não encontrado.' : 'Não foi possível ler este arquivo.');
  }
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE') {
    console.error(`A porta ${port} está ocupada. Tente: npm run dev -- ${port + 1}`);
  } else {
    console.error(`Não foi possível iniciar o servidor: ${error.message}`);
  }
  process.exit(1);
});

server.listen(port, host, () => {
  console.log(`\nPortfólio disponível em http://${host}:${port}\n`);
  console.log('Edite os arquivos, salve e atualize o navegador.');
  console.log('Para encerrar, pressione Ctrl+C.\n');
});

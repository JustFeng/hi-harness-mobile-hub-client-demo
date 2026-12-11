#!/usr/bin/env node
import { createServer as createHttpServer } from 'node:http';
import { createServer as createHttpsServer } from 'node:https';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

/** Tiny static server for the standalone Client Demo (supports native HTTPS without Nginx). */
export async function startStaticClientServer({ host = '0.0.0.0', port = 8792, tls } = {}) {
  const handler = async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      res.end(await readFile(join(root, 'index.html')));
      return;
    }
    if (req.method === 'GET' && url.pathname === '/app.bundle.js') {
      res.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store' });
      res.end(await readFile(join(root, 'app.bundle.js')));
      return;
    }
    res.writeHead(404).end('not_found');
  };
  const server = tls ? createHttpsServer(tls, handler) : createHttpServer(handler);
  await new Promise((r) => server.listen(port, host, r));
  const addr = server.address();
  const scheme = tls ? 'https' : 'http';
  return {
    url: `${scheme}://${host === '0.0.0.0' ? '127.0.0.1' : host}:${addr.port}`,
    port: addr.port,
    close: () => new Promise((r) => server.close(r)),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const flag = (name, fb) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 && args[i + 1] ? args[i + 1] : fb;
  };
  const host = flag('host', process.env.CLIENT_HOST ?? '0.0.0.0');
  const port = Number(flag('port', process.env.CLIENT_PORT ?? '8792'));
  const certPath = flag('cert', process.env.CLIENT_TLS_CERT ?? '');
  const keyPath = flag('key', process.env.CLIENT_TLS_KEY ?? '');
  const tls =
    certPath && keyPath
      ? { cert: await readFile(certPath), key: await readFile(keyPath) }
      : undefined;
  const srv = await startStaticClientServer({ host, port, tls });
  console.info(`Standalone Mobile Client Demo listening on ${host}:${srv.port} (${tls ? 'HTTPS' : 'HTTP'})`);
}

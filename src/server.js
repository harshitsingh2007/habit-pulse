import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_PORT, DEFAULT_STORE_PATH } from './config/defaults.js';
import { sendJson } from './http/router.js';
import { handleApiRoute } from './http/routes/habitsRoutes.js';
import { serveStaticAsset } from './http/staticFiles.js';
import { HabitService } from './services/habitService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_PUBLIC_DIR = path.resolve(__dirname, '..', 'public');

export function createAppServer({ storePath = DEFAULT_STORE_PATH, publicDir = DEFAULT_PUBLIC_DIR } = {}) {
  const service = new HabitService(storePath);

  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

      if (url.pathname.startsWith('/api/')) {
        const handled = await handleApiRoute(req, res, url, service);
        if (!handled) {
          sendJson(res, 404, { error: 'API route not found.' });
        }
        return;
      }

      if (req.method === 'GET') {
        const served = await serveStaticAsset(publicDir, url.pathname, res);
        if (served) return;
      }

      sendJson(res, 404, { error: 'Not found.' });
    } catch (err) {
      const status = err.statusCode || 500;
      sendJson(res, status, {
        error: status >= 500 ? 'Internal server error.' : err.message,
      });
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const server = createAppServer();
  server.listen(DEFAULT_PORT, () => {
    console.log(`habit-pulse listening on http://localhost:${DEFAULT_PORT}`);
  });
}

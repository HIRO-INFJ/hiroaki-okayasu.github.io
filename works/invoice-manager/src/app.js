import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { HttpError, send, sendJson, readBody, parseCookies, securityHeaders } from './http.js';
import { Router } from './router.js';
import { SESSION_COOKIE, loadSession, sessionCookie, safeEqual, LoginLimiter, purgeExpiredSessions } from './auth.js';
import authRoutes from './routes/auth.js';
import masterRoutes from './routes/master.js';
import documentRoutes from './routes/documents.js';
import reportRoutes from './routes/reports.js';
import recurringRoutes from './routes/recurring.js';
import { startRecurringTimer } from './recurring.js';
import { startBackupTimer } from './backup.js';

const PUBLIC_DIR = fileURLToPath(new URL('../public/', import.meta.url));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

export function createApp(db, { secureCookie = false, log = true, autoRecurring = true, backup = null } = {}) {
  const router = new Router();
  const limiter = new LoginLimiter();
  const deps = { db, limiter, secureCookie, backup };
  authRoutes(router, deps);
  masterRoutes(router, deps);
  documentRoutes(router, deps);
  reportRoutes(router, deps);
  recurringRoutes(router, deps);
  if (autoRecurring) startRecurringTimer(db);
  if (backup) startBackupTimer(db, backup);

  const sweeper = setInterval(() => {
    purgeExpiredSessions(db);
    limiter.sweep();
  }, 60 * 60 * 1000);
  sweeper.unref();

  const staticCache = new Map();

  function serveStatic(req, res, pathname) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(req, res, 405, { error: '許可されていない操作です' });
    let rel = pathname === '/' ? '/index.html' : pathname;
    let file;
    try {
      file = path.join(PUBLIC_DIR, path.normalize(decodeURIComponent(rel)));
    } catch {
      return send(req, res, 400, 'Bad Request', { 'Content-Type': 'text/plain' });
    }
    if (!file.startsWith(PUBLIC_DIR)) return send(req, res, 403, 'Forbidden', { 'Content-Type': 'text/plain' });

    let entry = staticCache.get(file);
    let stat;
    try {
      stat = fs.statSync(file);
      if (!stat.isFile()) throw new Error('not file');
    } catch {
      return send(req, res, 404, 'Not Found', { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    if (!entry || entry.mtime !== stat.mtimeMs) {
      const buf = fs.readFileSync(file);
      const type = MIME[path.extname(file)] || 'application/octet-stream';
      entry = {
        buf,
        gz: /^(text|application\/json|image\/svg)/.test(type) ? zlib.gzipSync(buf, { level: 9 }) : null,
        type,
        etag: `"${crypto.createHash('sha1').update(buf).digest('base64url')}"`,
        mtime: stat.mtimeMs,
      };
      staticCache.set(file, entry);
    }
    const headers = {
      'Content-Type': entry.type,
      ETag: entry.etag,
      // 毎回ETagで確かめる。変わっていなければ304で中身は送らない
      'Cache-Control': 'no-cache',
      Vary: 'Accept-Encoding',
    };
    if (req.headers['if-none-match'] === entry.etag) {
      res.writeHead(304, headers);
      return res.end();
    }
    const useGz = entry.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
    const body = useGz ? entry.gz : entry.buf;
    if (useGz) headers['Content-Encoding'] = 'gzip';
    res.writeHead(200, { ...headers, 'Content-Length': body.length });
    res.end(req.method === 'HEAD' ? undefined : body);
  }

  async function handleApi(req, res, url) {
    const m = router.match(req.method, url.pathname);
    if (!m) throw new HttpError(404, '見つかりません');
    if (m.notAllowed) throw new HttpError(405, '許可されていない操作です');
    const { route, params } = m;
    const opts = route.opts;
    const isWrite = !['GET', 'HEAD'].includes(req.method);

    const ctx = {
      req,
      res,
      url,
      query: url.searchParams,
      params,
      body: {},
      ip: req.socket.remoteAddress || '',
      user: null,
      session: null,
      setHeader: (k, val) => res.setHeader(k, val),
    };

    if (!opts.public) {
      const cookies = parseCookies(req.headers.cookie);
      const session = loadSession(db, cookies[SESSION_COOKIE]);
      if (!session) throw new HttpError(401, 'ログインしてください');
      ctx.session = session;
      ctx.user = session.user;
      if (session.refreshed) res.setHeader('Set-Cookie', sessionCookie(cookies[SESSION_COOKIE], { secure: secureCookie }));
      if (isWrite && !safeEqual(req.headers['x-csrf-token'] || '', session.csrf)) {
        throw new HttpError(403, 'ページを再読み込みしてから、もう一度お試しください');
      }
      if (opts.admin && ctx.user.role !== 'admin') throw new HttpError(403, 'この操作は管理者のみ実行できます');
      if (isWrite && !opts.anyRole && ctx.user.role === 'viewer') throw new HttpError(403, '閲覧のみの権限では変更できません');
    } else if (isWrite) {
      // ログイン前の送信も、同じサイトの画面からだけ受け付ける
      const origin = req.headers.origin;
      if (origin && origin !== `http://${req.headers.host}` && origin !== `https://${req.headers.host}`) {
        throw new HttpError(403, '送信元が正しくありません');
      }
    }

    if (isWrite) ctx.body = await readBody(req);
    const out = await route.handler(ctx);
    if (res.writableEnded) return;
    if (out && out.__raw) {
      return send(req, res, 200, out.body, out.headers);
    }
    sendJson(req, res, out?.__status || 200, out?.__status ? out.data : out ?? { ok: true });
  }

  return async function handler(req, res) {
    const started = process.hrtime.bigint();
    securityHeaders(res);
    let url;
    try {
      url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) await handleApi(req, res, url);
      else serveStatic(req, res, url.pathname);
    } catch (e) {
      if (res.headersSent) {
        res.destroy();
        return;
      }
      if (e instanceof HttpError) {
        sendJson(req, res, e.status, { error: e.message, ...e.extra });
      } else if (String(e?.message || '').includes('UNIQUE constraint failed: documents.kind, documents.number')) {
        sendJson(req, res, 409, { error: 'その番号はすでに使われています', field: 'number' });
      } else {
        console.error(e);
        sendJson(req, res, 500, { error: 'サーバーでエラーが発生しました' });
      }
    } finally {
      if (log && url?.pathname.startsWith('/api/')) {
        const ms = Number(process.hrtime.bigint() - started) / 1e6;
        console.log(`${req.method} ${url.pathname}${url.search} → ${res.statusCode} (${ms.toFixed(1)}ms)`);
      }
    }
  };
}


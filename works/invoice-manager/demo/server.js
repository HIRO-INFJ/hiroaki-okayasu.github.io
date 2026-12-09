// お試し版の「サーバー」。本物の処理（src/routes/*）をブラウザの中で動かし、
// 画面からの /api/ への問い合わせに Response を返す。データは IndexedDB に保存する
import { openDb } from '../src/db.js';
import { Router } from '../src/router.js';
import { HttpError, rawResponse } from '../src/http.js';
import authRoutes from '../src/routes/auth.js';
import masterRoutes from '../src/routes/master.js';
import documentRoutes from '../src/routes/documents.js';
import reportRoutes from '../src/routes/reports.js';
import recurringRoutes from '../src/routes/recurring.js';
import { runRecurring } from '../src/recurring.js';
import { today } from '../public/js/calc.js';
import { seedDemo } from '../scripts/demo-data.js';
import { loadSession, loginAsAdmin, LoginLimiter } from './auth.js';

// ---- ブラウザへの保存（IndexedDB） ----
const STORE = 'invoice-manager-demo';
function idb() {
  return new Promise((ok, ng) => {
    const req = indexedDB.open(STORE, 1);
    req.onupgradeneeded = () => req.result.createObjectStore('kv');
    req.onsuccess = () => ok(req.result);
    req.onerror = () => ng(req.error);
  });
}
async function idbDo(mode, fn) {
  const db = await idb();
  return new Promise((ok, ng) => {
    const tx = db.transaction('kv', mode);
    const req = fn(tx.objectStore('kv'));
    tx.oncomplete = () => ok(req?.result);
    tx.onerror = () => ng(tx.error);
  });
}
const loadSaved = () => idbDo('readonly', (s) => s.get('db')).catch(() => null);
const save = (bytes) => idbDo('readwrite', (s) => s.put(bytes, 'db'));
export const clearSaved = () => idbDo('readwrite', (s) => s.delete('db'));

let db;
let router;
let saveTimer = null;

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => save(db.raw.export()).catch((e) => console.warn('保存できませんでした', e)), 300);
}

function buildRouter() {
  const r = new Router();
  const deps = { db, limiter: new LoginLimiter(), secureCookie: false, backup: null };
  // バックアップのダウンロードは、ブラウザに入っているデータをそのまま渡す
  r.get(
    '/api/backup',
    (ctx) => {
      db.audit(ctx.user.id, 'backup', 'system', null, 'バックアップをダウンロード');
      return rawResponse(db.raw.export(), {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="invoice-backup_${today()}.db"`,
      });
    },
    { admin: true },
  );
  authRoutes(r, deps);
  masterRoutes(r, deps);
  documentRoutes(r, deps);
  reportRoutes(r, deps);
  recurringRoutes(r, deps);
  return r;
}

/** /api/ への問い合わせを1件処理する */
export async function handle(method, href, bodyText) {
  const url = new URL(href, 'https://demo.invalid');
  const json = (status, data) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  const isWrite = !['GET', 'HEAD'].includes(method);
  try {
    const m = router.match(method, url.pathname);
    if (!m) throw new HttpError(404, '見つかりません');
    if (m.notAllowed) throw new HttpError(405, '許可されていない操作です');
    const { route, params } = m;
    const headers = {};
    const ctx = { url, query: url.searchParams, params, body: {}, ip: 'demo', user: null, session: null, req: { headers: {} }, res: { writableEnded: false }, setHeader: (k, val) => (headers[k] = val) };
    if (!route.opts.public) {
      const session = loadSession(db);
      if (!session) throw new HttpError(401, 'ログインしてください');
      ctx.session = session;
      ctx.user = session.user;
      if (route.opts.admin && ctx.user.role !== 'admin') throw new HttpError(403, 'この操作は管理者のみ実行できます');
      if (isWrite && !route.opts.anyRole && ctx.user.role === 'viewer') throw new HttpError(403, '閲覧のみの権限では変更できません');
    }
    if (isWrite && bodyText) {
      try {
        ctx.body = JSON.parse(bodyText);
      } catch {
        throw new HttpError(400, '送信データを読み取れませんでした');
      }
    }
    const out = await route.handler(ctx);
    if (out && out.__raw) return new Response(out.body, { status: 200, headers: out.headers });
    return json(out?.__status || 200, out?.__status ? out.data : out ?? { ok: true });
  } catch (e) {
    if (e instanceof HttpError) return json(e.status, { error: e.message, ...e.extra });
    if (String(e?.message || '').includes('UNIQUE constraint failed: documents.kind, documents.number')) {
      return json(409, { error: 'その番号はすでに使われています', field: 'number' });
    }
    console.error(e);
    return json(500, { error: 'エラーが発生しました' });
  } finally {
    if (isWrite) scheduleSave();
  }
}

/** 画面と同じやり方で API を呼ぶ（お試しデータを作るとき） */
async function call(method, path, body) {
  const res = await handle(method, path, body ? JSON.stringify(body) : '');
  const data = await res.json();
  if (!res.ok) throw new Error(`${method} ${path}: ${data.error}`);
  return data;
}

/**
 * データベースを用意する。保存してあればそれを開き、なければお試しデータを作る。
 * fresh: true なら保存を捨てて作り直す
 */
export async function start({ fresh = false } = {}) {
  const saved = fresh ? null : await loadSaved();
  if (fresh) await clearSaved();
  globalThis.__DEMO_BYTES = saved || null;
  db = openDb(':memory:');
  router = buildRouter();
  if (!saved) {
    await seedDemo(call);
  } else {
    // 前に開いた日から日がたっていたら、その間の定期請求をここで作る
    runRecurring(db, { log: () => {} });
  }
  loginAsAdmin(db);
  await save(db.raw.export());
}

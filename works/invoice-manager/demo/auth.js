// お試し版で src/auth.js の代わりに読み込まれる（demo/index.html の importmap で差し替える）。
// パスワードの保存とログインの記録だけをブラウザ向けにし、ほかは本物をそのまま使う。
// 「?original」を付けると差し替えの対象から外れ、本物の src/auth.js が読み込まれる
export {
  SESSION_COOKIE,
  SESSION_TTL_MS,
  MIN_PASSWORD,
  passwordProblem,
  DEFAULT_PREFS,
  parsePrefs,
  sessionCookie,
  clearCookie,
  LoginLimiter,
} from '../src/auth.js?original';
import { parsePrefs } from '../src/auth.js?original';

const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const randomText = (n) => toHex(crypto.getRandomValues(new Uint8Array(n)));

// お試しのデータは見る人のブラウザの中にしかないので、PBKDF2 で軽めにかける
async function derive(pw, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 10000 }, key, 256);
  return toHex(bits);
}

export async function hashPassword(pw) {
  const salt = randomText(16);
  return `pbkdf2$${salt}$${await derive(pw, salt)}`;
}

export async function verifyPassword(pw, stored) {
  const [kind, salt, hash] = String(stored || '').split('$');
  if (kind !== 'pbkdf2' || !salt || !hash) return false;
  return (await derive(pw, salt)) === hash;
}

export async function burnTime(pw) {
  await derive(pw, 'dummy');
}

// ログイン中の人はページを開いている間だけ覚える（クッキーは使わない）
let current = null;

export function createSession(db, userId) {
  current = { hash: randomText(16), csrf: randomText(12), userId };
  return { token: current.hash, csrf: current.csrf };
}

export function loadSession(db) {
  if (!current) return null;
  const u = db.get('SELECT id, email, name, role, active, prefs FROM users WHERE id = ?', current.userId);
  if (!u || !u.active) return (current = null);
  return { hash: current.hash, csrf: current.csrf, refreshed: false, user: { id: u.id, email: u.email, name: u.name, role: u.role, prefs: parsePrefs(u.prefs) } };
}

export function destroySession() {
  current = null;
}

export function purgeExpiredSessions() {}

export const safeEqual = (a, b) => String(a) === String(b);

/** ページを開いたら、最初の管理者でログインした状態にする */
export function loginAsAdmin(db) {
  const admin = db.get("SELECT id FROM users WHERE role = 'admin' AND active = 1 ORDER BY id LIMIT 1");
  if (admin) createSession(db, admin.id);
}

import crypto from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(crypto.scrypt);
const SCRYPT = { N: 16384, r: 8, p: 1 };
const KEYLEN = 64;

export const SESSION_COOKIE = 'im_sid';
export const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14日
export const MIN_PASSWORD = 8;

export async function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(pw, salt, KEYLEN, SCRYPT);
  return `scrypt$${SCRYPT.N}$${SCRYPT.r}$${SCRYPT.p}$${salt.toString('base64')}$${key.toString('base64')}`;
}

export async function verifyPassword(pw, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const [, N, r, p, saltB64, keyB64] = parts;
  const expected = Buffer.from(keyB64, 'base64');
  const key = await scrypt(pw, Buffer.from(saltB64, 'base64'), expected.length, {
    N: Number(N),
    r: Number(r),
    p: Number(p),
  });
  return crypto.timingSafeEqual(key, expected);
}

// 存在しないメールでも同じだけ時間をかけ、登録の有無を推測させない
let dummyHash = null;
export async function burnTime(pw) {
  dummyHash ??= await hashPassword('dummy-password-for-timing');
  await verifyPassword(pw, dummyHash);
}

export function passwordProblem(pw) {
  if (typeof pw !== 'string' || pw.length < MIN_PASSWORD) return `パスワードは${MIN_PASSWORD}文字以上にしてください`;
  if (pw.length > 200) return 'パスワードが長すぎます';
  return null;
}

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

export function createSession(db, userId) {
  const token = crypto.randomBytes(32).toString('base64url');
  const csrf = crypto.randomBytes(24).toString('base64url');
  const now = Date.now();
  db.run('INSERT INTO sessions(token_hash, user_id, csrf, expires_at, created_at) VALUES (?, ?, ?, ?, ?)',
    sha256(token), userId, csrf, now + SESSION_TTL_MS, now);
  return { token, csrf };
}

/** クッキーのトークンからログイン中の人を引く。期限が半分を切ったら延ばす */
export function loadSession(db, token) {
  if (!token || token.length > 100) return null;
  const hash = sha256(token);
  const row = db.get(
    `SELECT s.token_hash, s.csrf, s.expires_at, u.id, u.email, u.name, u.role, u.active, u.prefs
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ?`,
    hash,
  );
  const now = Date.now();
  if (!row || row.expires_at < now || !row.active) {
    if (row) db.run('DELETE FROM sessions WHERE token_hash = ?', hash);
    return null;
  }
  let refreshed = false;
  if (row.expires_at - now < SESSION_TTL_MS / 2) {
    db.run('UPDATE sessions SET expires_at = ? WHERE token_hash = ?', now + SESSION_TTL_MS, hash);
    refreshed = true;
  }
  return {
    hash,
    csrf: row.csrf,
    refreshed,
    user: { id: row.id, email: row.email, name: row.name, role: row.role, prefs: parsePrefs(row.prefs) },
  };
}

/** ユーザーごとの画面の設定。ない項目は既定値 */
export const DEFAULT_PREFS = { confirm_status: true };
export function parsePrefs(text) {
  let p = {};
  try {
    p = JSON.parse(text || '{}');
  } catch {
    p = {};
  }
  return { ...DEFAULT_PREFS, ...p };
}

export function destroySession(db, hash) {
  db.run('DELETE FROM sessions WHERE token_hash = ?', hash);
}

export function purgeExpiredSessions(db) {
  db.run('DELETE FROM sessions WHERE expires_at < ?', Date.now());
}

export function sessionCookie(token, { secure }) {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? '; Secure' : ''}`;
}

export function clearCookie({ secure }) {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure ? '; Secure' : ''}`;
}

export function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/**
 * ログインの総当たり対策。
 * 同じ「IP＋メール」で5回、同じIPで30回まちがえると15分止める。
 */
export class LoginLimiter {
  constructor({ perAccount = 5, perIp = 30, windowMs = 15 * 60 * 1000 } = {}) {
    this.perAccount = perAccount;
    this.perIp = perIp;
    this.windowMs = windowMs;
    this.map = new Map();
  }
  #bump(key, limit) {
    const now = Date.now();
    let e = this.map.get(key);
    if (!e || e.reset < now) e = { count: 0, reset: now + this.windowMs };
    e.count++;
    this.map.set(key, e);
    return e.count >= limit;
  }
  #blocked(key, limit) {
    const e = this.map.get(key);
    if (!e) return 0;
    if (e.reset < Date.now()) {
      this.map.delete(key);
      return 0;
    }
    return e.count >= limit ? e.reset - Date.now() : 0;
  }
  retryAfter(ip, email) {
    return Math.max(this.#blocked(`a:${ip}|${email}`, this.perAccount), this.#blocked(`i:${ip}`, this.perIp));
  }
  fail(ip, email) {
    this.#bump(`a:${ip}|${email}`, this.perAccount);
    this.#bump(`i:${ip}`, this.perIp);
  }
  success(ip, email) {
    this.map.delete(`a:${ip}|${email}`);
  }
  sweep() {
    const now = Date.now();
    for (const [k, e] of this.map) if (e.reset < now) this.map.delete(k);
  }
}

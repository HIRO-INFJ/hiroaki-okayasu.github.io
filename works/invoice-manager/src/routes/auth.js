import { HttpError, bad, v } from '../http.js';
import {
  hashPassword,
  verifyPassword,
  burnTime,
  passwordProblem,
  createSession,
  destroySession,
  sessionCookie,
  clearCookie,
  parsePrefs,
} from '../auth.js';

export const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, role: u.role, prefs: parsePrefs(u.prefs) });

export default function authRoutes(r, { db, limiter, secureCookie }) {
  const needsSetup = () => db.get('SELECT COUNT(*) AS n FROM users').n === 0;

  r.get('/api/setup-status', () => ({ needsSetup: needsSetup() }), { public: true });

  // 最初の1回だけ：管理者アカウントを作成
  r.post(
    '/api/setup',
    async (ctx) => {
      if (!needsSetup()) throw new HttpError(409, '初期設定は完了しています');
      const b = ctx.body;
      const name = v.str(b.name, '氏名', { required: true, max: 60 });
      const email = v.email(b.email);
      const companyName = v.str(b.company_name, '会社名・屋号', { max: 120 });
      const problem = passwordProblem(b.password);
      if (problem) throw bad(problem, 'password');
      const hash = await hashPassword(b.password);
      const user = db.tx(() => {
        if (!needsSetup()) throw new HttpError(409, '初期設定は完了しています');
        const { lastInsertRowid } = db.run(
          "INSERT INTO users(email, name, password_hash, role) VALUES (?, ?, ?, 'admin')",
          email,
          name,
          hash,
        );
        if (companyName) db.setSettings({ company_name: companyName });
        db.audit(lastInsertRowid, 'setup', 'user', lastInsertRowid, '初期設定（管理者を作成）');
        return { id: Number(lastInsertRowid), email, name, role: 'admin', prefs: parsePrefs('{}') };
      });
      const { token, csrf } = createSession(db, user.id);
      ctx.setHeader('Set-Cookie', sessionCookie(token, { secure: secureCookie }));
      return { user, csrf };
    },
    { public: true },
  );

  r.post(
    '/api/login',
    async (ctx) => {
      const email = String(ctx.body.email || '').trim().toLowerCase().slice(0, 254);
      const password = String(ctx.body.password || '');
      const wait = limiter.retryAfter(ctx.ip, email);
      if (wait > 0) {
        ctx.setHeader('Retry-After', String(Math.ceil(wait / 1000)));
        throw new HttpError(429, `ログインの失敗が続いたため一時的にロックしています。${Math.ceil(wait / 60000)}分ほど経ってから再度お試しください`);
      }
      const u = db.get('SELECT * FROM users WHERE email = ?', email);
      let ok = false;
      if (u) ok = await verifyPassword(password, u.password_hash);
      else await burnTime(password);
      if (!ok || !u.active) {
        limiter.fail(ctx.ip, email);
        throw new HttpError(401, 'メールアドレスまたはパスワードが正しくありません');
      }
      limiter.success(ctx.ip, email);
      db.run("UPDATE users SET last_login_at = strftime('%Y-%m-%d %H:%M:%S','now','localtime') WHERE id = ?", u.id);
      db.audit(u.id, 'login', 'user', u.id, 'ログイン');
      const { token, csrf } = createSession(db, u.id);
      ctx.setHeader('Set-Cookie', sessionCookie(token, { secure: secureCookie }));
      return { user: publicUser(u), csrf };
    },
    { public: true },
  );

  r.post(
    '/api/logout',
    (ctx) => {
      destroySession(db, ctx.session.hash);
      ctx.setHeader('Set-Cookie', clearCookie({ secure: secureCookie }));
      return { ok: true };
    },
    { anyRole: true },
  );

  r.get('/api/me', (ctx) => ({ user: ctx.user, csrf: ctx.session.csrf }));

  r.post(
    '/api/me/password',
    async (ctx) => {
      const u = db.get('SELECT * FROM users WHERE id = ?', ctx.user.id);
      if (!(await verifyPassword(String(ctx.body.current || ''), u.password_hash))) {
        throw bad('現在のパスワードが正しくありません', 'current');
      }
      const problem = passwordProblem(ctx.body.next);
      if (problem) throw bad(problem, 'next');
      const hash = await hashPassword(ctx.body.next);
      db.tx(() => {
        db.run('UPDATE users SET password_hash = ? WHERE id = ?', hash, u.id);
        // ほかの端末のログインは切る（いま使っている画面は残す）
        db.run('DELETE FROM sessions WHERE user_id = ? AND token_hash <> ?', u.id, ctx.session.hash);
        db.audit(u.id, 'update', 'user', u.id, 'パスワードを変更');
      });
      return { ok: true };
    },
    { anyRole: true },
  );

  r.put(
    '/api/me',
    (ctx) => {
      const name = v.str(ctx.body.name, '氏名', { required: true, max: 60 });
      db.run('UPDATE users SET name = ? WHERE id = ?', name, ctx.user.id);
      return { user: { ...ctx.user, name } };
    },
    { anyRole: true },
  );

  // 画面の設定（自分の分だけ）
  r.put(
    '/api/me/prefs',
    (ctx) => {
      const b = ctx.body || {};
      const prefs = { ...ctx.user.prefs };
      if ('confirm_status' in b) prefs.confirm_status = !!b.confirm_status;
      db.run('UPDATE users SET prefs = ? WHERE id = ?', JSON.stringify(prefs), ctx.user.id);
      return { user: { ...ctx.user, prefs } };
    },
    { anyRole: true },
  );
}

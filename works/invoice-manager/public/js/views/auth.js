import { html, api, $, formValues, showFieldError, field } from '../lib.js';
import { afterLogin } from '../app.js';

function authCard(title, lead, body) {
  return html`<div class="auth-card">
    <div class="auth-brand"><img src="favicon.svg" alt="" width="36" height="36" /><span>請求書管理</span></div>
    <h1 class="auth-title">${title}</h1>
    ${lead ? html`<p class="muted auth-lead">${lead}</p>` : ''}
    ${body}
  </div>`;
}

function bindForm(form, submit) {
  const err = $('.form-error', form);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('[type=submit]', form);
    btn.disabled = true;
    err.hidden = true;
    try {
      await submit(formValues(form));
    } catch (ex) {
      err.hidden = false;
      err.textContent = ex.message;
      showFieldError(form, ex);
    } finally {
      btn.disabled = false;
    }
  });
}

export async function loginView(ctx) {
  ctx.title('ログイン');
  const s = await api('/api/setup-status');
  if (s.needsSetup) return location.replace('#/setup');
  ctx.el.innerHTML = String(
    authCard(
      'ログイン',
      '',
      html`<form class="stack" novalidate>
        ${field('メールアドレス', html`<input name="email" type="email" autocomplete="username" required autofocus />`)}
        ${field('パスワード', html`<input name="password" type="password" autocomplete="current-password" required />`)}
        <p class="form-error" hidden></p>
        <button type="submit" class="btn btn-primary btn-block">ログイン</button>
      </form>`,
    ),
  );
  bindForm($('form', ctx.el), async (v) => afterLogin(await api('/api/login', { method: 'POST', body: v })));
}

export async function setupView(ctx) {
  ctx.title('初期設定');
  const s = await api('/api/setup-status');
  if (!s.needsSetup) return location.replace('#/login');
  ctx.el.innerHTML = String(
    authCard(
      '初期設定',
      '管理者アカウントを作成してください。その他のユーザーは、設定画面から追加できます。',
      html`<form class="stack" novalidate>
        ${field('会社名・屋号', html`<input name="company_name" autocomplete="organization" placeholder="例：〇〇デザイン事務所" />`, { hint: '請求書に記載されます。後から変更できます' })}
        ${field('氏名', html`<input name="name" autocomplete="name" required />`, { required: true })}
        ${field('メールアドレス', html`<input name="email" type="email" autocomplete="username" required />`, { required: true, hint: 'ログインIDとして使用します' })}
        ${field('パスワード', html`<input name="password" type="password" autocomplete="new-password" minlength="8" required />`, { required: true, hint: '8文字以上' })}
        <p class="form-error" hidden></p>
        <button type="submit" class="btn btn-primary btn-block">登録して開始</button>
      </form>`,
    ),
  );
  bindForm($('form', ctx.el), async (v) => {
    const me = await api('/api/setup', { method: 'POST', body: v });
    sessionStorage.setItem('afterLogin', '#/settings');
    afterLogin(me);
  });
}

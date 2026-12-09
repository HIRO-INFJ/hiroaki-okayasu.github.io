import { html, raw, api, state, icon, $, toast, errorToast, isAdmin } from './lib.js';
import { loginView, setupView } from './views/auth.js';
import { dashboardView } from './views/dashboard.js';
import { documentListView, documentEditView, documentDetailView } from './views/documents.js';
import { paymentsView } from './views/payments.js';
import { clientListView, clientDetailView } from './views/clients.js';
import { itemsView } from './views/items.js';
import { settingsView } from './views/settings.js';
import { recurringListView, recurringEditView, recurringDetailView } from './views/recurring.js';
import { reportsView } from './views/reports.js';

const ROUTES = [
  ['/login', loginView, { public: true }],
  ['/setup', setupView, { public: true }],
  ['/', dashboardView, { nav: 'home' }],
  ['/invoices', documentListView('invoice'), { nav: 'invoices' }],
  ['/invoices/new', documentEditView('invoice'), { nav: 'invoices' }],
  ['/invoices/:id', documentDetailView('invoice'), { nav: 'invoices' }],
  ['/invoices/:id/edit', documentEditView('invoice'), { nav: 'invoices' }],
  ['/quotes', documentListView('quote'), { nav: 'quotes' }],
  ['/quotes/new', documentEditView('quote'), { nav: 'quotes' }],
  ['/quotes/:id', documentDetailView('quote'), { nav: 'quotes' }],
  ['/quotes/:id/edit', documentEditView('quote'), { nav: 'quotes' }],
  ['/recurring', recurringListView, { nav: 'recurring' }],
  ['/recurring/new', recurringEditView, { nav: 'recurring' }],
  ['/recurring/:id', recurringDetailView, { nav: 'recurring' }],
  ['/recurring/:id/edit', recurringEditView, { nav: 'recurring' }],
  ['/payments', paymentsView, { nav: 'payments' }],
  ['/reports', reportsView, { nav: 'reports' }],
  ['/clients', clientListView, { nav: 'clients' }],
  ['/clients/:id', clientDetailView, { nav: 'clients' }],
  ['/items', itemsView, { nav: 'items' }],
  ['/settings', settingsView, { nav: 'settings' }],
  ['/settings/:tab', settingsView, { nav: 'settings' }],
].map(([pattern, view, opts]) => ({ parts: pattern.split('/').filter(Boolean), view, opts }));

const NAV = [
  ['home', '#/', 'ダッシュボード', 'home'],
  ['invoices', '#/invoices', '請求書', 'invoice'],
  ['recurring', '#/recurring', '定期請求', 'repeat'],
  ['quotes', '#/quotes', '見積書', 'quote'],
  ['payments', '#/payments', '入金', 'payment'],
  ['reports', '#/reports', '年間レポート', 'report'],
  ['clients', '#/clients', '取引先', 'client'],
  ['items', '#/items', '品目', 'item'],
  ['settings', '#/settings', '設定', 'settings'],
];
const ROLE_LABEL = { admin: '管理者', staff: 'スタッフ', viewer: '閲覧のみ' };

function parseHash() {
  const h = location.hash.replace(/^#/, '') || '/';
  const [path, query = ''] = h.split('?');
  return { path, query: new URLSearchParams(query) };
}

function match(path) {
  const segs = path.split('/').filter(Boolean);
  for (const r of ROUTES) {
    if (r.parts.length !== segs.length) continue;
    const params = {};
    if (r.parts.every((p, i) => (p.startsWith(':') ? ((params[p.slice(1)] = decodeURIComponent(segs[i])), true) : p === segs[i]))) {
      return { route: r, params };
    }
  }
  return null;
}

let navSeq = 0;
let current = null; // { guard }
let lastHash = location.hash;
let skipNext = false;

function renderShell(active) {
  const app = $('#app');
  if (!$('.shell', app)) {
    app.innerHTML = String(html`
      <div class="shell">
        <aside class="sidebar no-print">
          <div class="brand">
            <img src="favicon.svg" alt="" width="28" height="28" />
            <span>請求書管理</span>
            <button class="icon-btn nav-toggle" aria-label="メニュー">${icon('menu')}</button>
          </div>
          <nav class="nav"></nav>
          <div class="side-foot">
            <div class="me"></div>
            <button class="btn btn-ghost-dark btn-sm" data-logout>${icon('logout')}ログアウト</button>
          </div>
        </aside>
        <main id="view" tabindex="-1"></main>
      </div>`);
    $('[data-logout]', app).onclick = async () => {
      try {
        await api('/api/logout', { method: 'POST' });
      } catch {}
      state.user = null;
      state.settings = null;
      location.hash = '#/login';
    };
    $('.nav-toggle', app).onclick = () => $('.sidebar', app).classList.toggle('open');
  }
  $('.nav', app).innerHTML = String(
    html`${NAV.map(
      ([key, href, label, ic]) => html`<a href="${href}" class="nav-link${key === active ? ' active' : ''}" ${key === active ? raw('aria-current="page"') : ''}>${icon(ic)}<span>${label}</span></a>`,
    )}`,
  );
  $('.me', app).innerHTML = String(html`<div class="me-name">${state.user.name}</div><div class="me-role">${ROLE_LABEL[state.user.role]}</div>`);
  $('.sidebar', app).classList.remove('open');
  // 画面ごとに新しい入れ物にして、前の画面のイベントを持ち越さない
  const fresh = document.createElement('main');
  fresh.id = 'view';
  fresh.tabIndex = -1;
  $('#view', app).replaceWith(fresh);
  return fresh;
}

async function route() {
  if (skipNext) {
    skipNext = false;
    return;
  }
  // 編集中に離れようとしたら確かめる
  if (current?.guard && !current.guard()) {
    skipNext = true;
    history.replaceState(null, '', lastHash || '#/');
    return;
  }
  lastHash = location.hash;
  const seq = ++navSeq;
  const { path, query } = parseHash();
  const m = match(path);
  if (!m) {
    location.replace('#/');
    return;
  }
  if (!m.route.opts.public && !state.user) {
    location.replace('#/login');
    return;
  }
  if (m.route.opts.public && state.user && path === '/login') {
    location.replace('#/');
    return;
  }

  let el;
  if (m.route.opts.public) {
    $('#app').innerHTML = '<div class="auth-wrap" id="view"></div>';
    el = $('#view');
  } else {
    el = renderShell(m.route.opts.nav);
  }
  el.classList.add('loading');
  const ctx = {
    el,
    params: m.params,
    query,
    alive: () => seq === navSeq,
    title: (t) => (document.title = t ? `${t} | 請求書管理` : '請求書管理'),
    guard: null,
  };
  current = ctx;
  ctx.title('');
  try {
    await m.route.view(ctx);
  } catch (e) {
    if (ctx.alive()) {
      if (e.status === 404) el.innerHTML = String(html`<div class="page"><div class="empty"><div class="empty-title">ページが見つかりません</div><p class="muted">${e.message}</p><a class="btn" href="#/">ダッシュボードに戻る</a></div></div>`);
      else if (e.status !== 401) {
        el.innerHTML = String(html`<div class="page"><div class="empty"><div class="empty-title">表示できませんでした</div><p class="muted">${e.message}</p></div></div>`);
        errorToast(e);
      }
    }
  } finally {
    if (ctx.alive()) {
      el.classList.remove('loading');
      if (!m.route.opts.public) window.scrollTo(0, 0);
    }
  }
}

window.addEventListener('hashchange', route);
window.addEventListener('beforeunload', (e) => {
  if (current?.guard && !current.guard(true)) {
    e.preventDefault();
    e.returnValue = '';
  }
});

async function boot() {
  try {
    const me = await api('/api/me');
    state.user = me.user;
    state.csrf = me.csrf;
  } catch (e) {
    if (e.status === 401) {
      const s = await api('/api/setup-status').catch(() => ({ needsSetup: false }));
      if (s.needsSetup) {
        location.replace('#/setup');
      } else if (!location.hash.startsWith('#/login')) {
        sessionStorage.setItem('afterLogin', location.hash);
        location.replace('#/login');
      }
    } else {
      $('#app').innerHTML = String(html`<div class="boot">${e.message}</div>`);
      return;
    }
  }
  route();
}

export function afterLogin(me) {
  state.user = me.user;
  state.csrf = me.csrf;
  const next = sessionStorage.getItem('afterLogin');
  sessionStorage.removeItem('afterLogin');
  location.hash = next && !next.startsWith('#/login') && !next.startsWith('#/setup') ? next : '#/';
  toast('ログインしました');
}

export { isAdmin };
boot();

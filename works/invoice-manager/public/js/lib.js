// 画面づくりの共通部品

// ---- HTMLの組み立て（差し込む値は必ずエスケープする） ----
export class Raw {
  constructor(s) {
    this.s = s;
  }
  toString() {
    return this.s;
  }
}
export const raw = (s) => new Raw(String(s));
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);
function toHtml(v) {
  if (v == null || v === false || v === true) return '';
  if (v instanceof Raw) return v.s;
  if (Array.isArray(v)) return v.map(toHtml).join('');
  return esc(v);
}
export function html(strings, ...vals) {
  let out = '';
  strings.forEach((s, i) => {
    out += s;
    if (i < vals.length) out += toHtml(vals[i]);
  });
  return new Raw(out);
}

// ---- 表示の形 ----
export const yen = (n) => {
  const v = Math.round(Number(n) || 0);
  return (v < 0 ? '-¥' : '¥') + Math.abs(v).toLocaleString('ja-JP');
};
export const num = (n) => (Number(n) || 0).toLocaleString('ja-JP', { maximumFractionDigits: 3 });
export const jpDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${y}年${m}月${d}日`;
};
export const slashDate = (iso) => (iso ? iso.slice(0, 10).replaceAll('-', '/') : '');
export const shortYen = (n) => {
  const a = Math.abs(n);
  if (a >= 100_000_000) return `${+(n / 100_000_000).toFixed(1)}億`;
  if (a >= 10_000) return `${+(n / 10_000).toFixed(a >= 1_000_000 ? 0 : 1)}万`;
  return n.toLocaleString('ja-JP');
};

// ---- 状態 ----
export const state = { user: null, csrf: '', settings: null };

export class ApiError extends Error {
  constructor(message, status, field) {
    super(message);
    this.status = status;
    this.field = field;
  }
}

export async function api(path, { method = 'GET', body } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (method !== 'GET') headers['X-CSRF-Token'] = state.csrf;
  let res;
  try {
    res = await fetch(path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined, credentials: 'same-origin' });
  } catch {
    throw new ApiError('サーバーに接続できません。起動しているか確認してください', 0);
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !['/api/login', '/api/me/password'].includes(path)) {
    state.user = null;
    if (!location.hash.startsWith('#/login')) location.hash = '#/login';
  }
  if (!res.ok) throw new ApiError(data.error || `エラーが発生しました（${res.status}）`, res.status, data.field);
  return data;
}

export async function getSettings(force = false) {
  if (!state.settings || force) state.settings = await api('/api/settings');
  return state.settings;
}

export const canEdit = () => state.user && state.user.role !== 'viewer';
export const isAdmin = () => state.user?.role === 'admin';

// ---- 小物 ----
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function debounce(fn, ms = 250) {
  let t;
  return (...a) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...a), ms);
  };
}

export function qs(obj) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(obj)) if (v !== '' && v != null) p.set(k, v);
  const s = p.toString();
  return s ? `?${s}` : '';
}

/** フォームの中身をオブジェクトにする（チェックボックスは true/false） */
export function formValues(form) {
  const out = {};
  for (const el of form.elements) {
    if (!el.name) continue;
    if (el.type === 'checkbox') out[el.name] = el.checked;
    else if (el.type === 'radio') {
      if (el.checked) out[el.name] = el.value;
    } else out[el.name] = el.value;
  }
  return out;
}

export function showFieldError(form, err) {
  $$('.field-error', form).forEach((e) => e.classList.remove('field-error'));
  if (err?.field) {
    const el = form.querySelector(`[name="${err.field}"]`);
    if (el) {
      el.classList.add('field-error');
      el.focus();
    }
  }
}

// ---- 通知 ----
export function toast(message, tone = 'ok') {
  let box = $('#toasts');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toasts';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    document.body.append(box);
  }
  const t = document.createElement('div');
  t.className = `toast toast-${tone}`;
  t.textContent = message;
  box.append(t);
  setTimeout(() => t.classList.add('toast-out'), tone === 'error' ? 5000 : 2600);
  setTimeout(() => t.remove(), tone === 'error' ? 5400 : 3000);
}

export const errorToast = (e) => toast(e?.message || 'エラーが発生しました', 'error');

// ---- ダイアログ ----
function makeDialog(inner, { wide = false } = {}) {
  const d = document.createElement('dialog');
  d.className = `modal${wide ? ' modal-wide' : ''}`;
  d.innerHTML = String(inner);
  document.body.append(d);
  d.addEventListener('close', () => setTimeout(() => d.remove(), 0));
  d.addEventListener('click', (e) => {
    if (e.target === d) d.close('cancel');
  });
  d.showModal();
  return d;
}

export function confirmDialog({ title, message = '', ok = 'OK', danger = false }) {
  return new Promise((resolve) => {
    const d = makeDialog(html`
      <form method="dialog" class="modal-body">
        <h2 class="modal-title">${title}</h2>
        ${message ? html`<p class="modal-text">${message}</p>` : ''}
        <div class="modal-actions">
          <button value="cancel" class="btn">キャンセル</button>
          <button value="ok" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" autofocus>${ok}</button>
        </div>
      </form>`);
    d.addEventListener('close', () => resolve(d.returnValue === 'ok'));
  });
}

/**
 * 入力フォームのダイアログ。onSubmit が例外を投げたら閉じずにエラーを出す。
 * 戻り値は onSubmit の結果（やめたら null）
 */
export function formDialog({ title, body, submit = '保存', onSubmit, wide = false, readOnly = false }) {
  return new Promise((resolve) => {
    let result = null;
    const d = makeDialog(
      html`<form class="modal-body" novalidate>
        <h2 class="modal-title">${title}</h2>
        <div class="modal-fields">${body}</div>
        <p class="form-error" hidden></p>
        <div class="modal-actions">
          <button type="button" class="btn" data-cancel>${readOnly ? '閉じる' : 'キャンセル'}</button>
          ${readOnly ? '' : html`<button type="submit" class="btn btn-primary">${submit}</button>`}
        </div>
      </form>`,
      { wide },
    );
    const form = d.querySelector('form');
    const errEl = d.querySelector('.form-error');
    d.querySelector('[data-cancel]').onclick = () => d.close('cancel');
    form.querySelector('input:not([type=hidden]),select,textarea')?.focus();
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type=submit]');
      btn.disabled = true;
      try {
        result = await onSubmit(formValues(form), form);
        d.close('ok');
      } catch (err) {
        errEl.hidden = false;
        errEl.textContent = err.message;
        showFieldError(form, err);
      } finally {
        btn.disabled = false;
      }
    });
    d.addEventListener('close', () => resolve(result));
  });
}

// ---- 部品 ----
import { STATUS } from './calc.js';

export function badge(key) {
  const s = STATUS[key] || { label: key, tone: 'gray' };
  return html`<span class="badge badge-${s.tone}">${s.label}</span>`;
}

export function pager({ page, per, total }) {
  const pages = Math.max(1, Math.ceil(total / per));
  if (pages <= 1) return html`<div class="pager"><span class="muted">${total}件</span></div>`;
  const from = (page - 1) * per + 1;
  const to = Math.min(total, page * per);
  return html`<div class="pager">
    <span class="muted">${total}件中 ${from}–${to}件</span>
    <button class="btn btn-sm" data-page="${page - 1}" ${page <= 1 ? raw('disabled') : ''}>前へ</button>
    <span class="pager-num">${page} / ${pages}</span>
    <button class="btn btn-sm" data-page="${page + 1}" ${page >= pages ? raw('disabled') : ''}>次へ</button>
  </div>`;
}

export function emptyState(title, text = '', action = '') {
  return html`<div class="empty">
    <div class="empty-title">${title}</div>
    ${text ? html`<p class="muted">${text}</p>` : ''}
    ${action}
  </div>`;
}

export function field(label, control, { hint = '', span = 1, required = false } = {}) {
  return html`<label class="field${span > 1 ? ` span-${span}` : ''}">
    <span class="field-label">${label}${required ? html`<em class="req">必須</em>` : ''}</span>
    ${control}
    ${hint ? html`<span class="field-hint">${hint}</span>` : ''}
  </label>`;
}

export function options(list, selected) {
  return list.map(([value, label]) => html`<option value="${value}" ${String(value) === String(selected) ? raw('selected') : ''}>${label}</option>`);
}

/** 画面の外へファイルを落とす（CSV・バックアップ） */
export function download(url) {
  const a = document.createElement('a');
  a.href = url;
  a.rel = 'noopener';
  document.body.append(a);
  a.click();
  a.remove();
}

// ---- アイコン（線だけの簡単なもの） ----
const ICONS = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  invoice: 'M6 2h9l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm8 0v6h6M8 13h8M8 17h5',
  quote: 'M6 2h12a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM8 7h8M8 11h8M8 15h4',
  payment: 'M3 6h18v12H3zM3 10h18M7 15h3',
  client: 'M3 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M14 9h6a1 1 0 0 1 1 1v11M7 8h3M7 12h3M7 16h3M17 13h1M17 17h1M2 21h20',
  item: 'M20 7 12 3 4 7v10l8 4 8-4zM4 7l8 4 8-4M12 11v10',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  plus: 'M12 5v14M5 12h14',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  print: 'M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  up: 'M12 19V5M5 12l7-7 7 7',
  down: 'M12 5v14M19 12l-7 7-7-7',
  x: 'M18 6 6 18M6 6l12 12',
  back: 'M15 18l-6-6 6-6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  copy: 'M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
  repeat: 'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  report: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  archive: 'M3 4h18v4H3zM5 8v12h14V8M10 12h4',
  edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
};
// 印刷する。保存する PDF のファイル名は、ブラウザがページのタイトルから決めるので、その間だけタイトルを変える。
// 公開サイトの中（同じサイトの iframe）で開いているときは、外側のページのタイトルが使われるブラウザがあるので、そちらも変える
export function printAs(name) {
  const title = String(name).replace(/[\\/:*?"<>|]+/g, '_').replace(/\s+/g, ' ').trim();
  const docs = [document];
  try {
    if (window.top !== window && window.top.document) docs.push(window.top.document);
  } catch {
    // 別のサイトの中で開いているときは外側に触れない
  }
  const before = docs.map((d) => d.title);
  docs.forEach((d) => (d.title = title));
  let done = false;
  const restore = () => {
    if (done) return;
    done = true;
    docs.forEach((d, i) => (d.title = before[i]));
  };
  // print() がすぐ戻るブラウザもあるので、印刷画面が閉じてから戻す（来ないときのために時間でも戻す）
  window.addEventListener('afterprint', restore, { once: true });
  setTimeout(restore, 60_000);
  window.print();
}

export function icon(name, cls = '') {
  return raw(
    `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[name]}"/></svg>`,
  );
}

/** いまの画面を読み込み直す（新しい入れ物で描き直す） */
export const reloadView = () => window.dispatchEvent(new HashChangeEvent('hashchange'));

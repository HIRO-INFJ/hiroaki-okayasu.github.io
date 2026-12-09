import { html, api, yen, slashDate, $, $$, debounce, qs, errorToast, pager, emptyState, icon, download, options } from '../lib.js';

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function presetRange(key) {
  const n = new Date();
  const y = n.getFullYear();
  const m = n.getMonth();
  return {
    this_month: [new Date(y, m, 1), new Date(y, m + 1, 0)],
    last_month: [new Date(y, m - 1, 1), new Date(y, m, 0)],
    this_year: [new Date(y, 0, 1), new Date(y, 11, 31)],
    all: null,
  }[key];
}

export async function paymentsView(ctx) {
  ctx.title('入金');
  const def = presetRange('this_month');
  const f = {
    from: ctx.query.has('from') ? ctx.query.get('from') : iso(def[0]),
    to: ctx.query.has('to') ? ctx.query.get('to') : iso(def[1]),
    q: ctx.query.get('q') || '',
    client_id: ctx.query.get('client_id') || '',
    page: 1,
  };
  const clients = await api('/api/clients?per=1000');
  if (!ctx.alive()) return;

  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head">
      <div>
        <h1>入金</h1>
        <p class="muted">入金は各請求書の画面の「入金を記録」から登録します。</p>
      </div>
      <div class="page-actions">
        <a class="btn" href="#/invoices?status=unpaid">未入金の請求書を表示</a>
        <button class="btn" data-csv>${icon('download')}CSV</button>
      </div>
    </header>
    <div class="chips">
      ${[['this_month', '今月'], ['last_month', '先月'], ['this_year', '今年'], ['all', 'すべての期間']].map(
        ([k, l]) => html`<button class="chip" data-preset="${k}">${l}</button>`,
      )}
    </div>
    <div class="filters">
      <label class="search">${icon('search')}<input type="search" name="q" value="${f.q}" placeholder="請求番号・取引先・メモで検索" aria-label="検索" /></label>
      <select name="client_id" aria-label="取引先"><option value="">取引先：すべて</option>${options(clients.rows.map((c) => [c.id, c.name]), f.client_id)}</select>
      <div class="range">
        <input type="date" name="from" value="${f.from}" aria-label="入金日（から）" /><span>〜</span><input type="date" name="to" value="${f.to}" aria-label="入金日（まで）" />
      </div>
    </div>
    <div class="card table-card"><div class="table-wrap" data-table></div></div>
  </div>`);
  const tableEl = $('[data-table]', ctx.el);

  const markPreset = () => {
    $$('[data-preset]', ctx.el).forEach((b) => {
      const r = presetRange(b.dataset.preset);
      b.classList.toggle('active', r ? f.from === iso(r[0]) && f.to === iso(r[1]) : !f.from && !f.to);
    });
  };

  async function load() {
    history.replaceState(null, '', `#/payments${qs({ from: f.from, to: f.to, q: f.q, client_id: f.client_id })}`);
    markPreset();
    const data = await api(`/api/payments${qs(f)}`);
    if (!ctx.alive()) return;
    if (!data.rows.length) {
      tableEl.innerHTML = String(emptyState('この条件の入金はありません'));
      return;
    }
    tableEl.innerHTML = String(html`<table class="table table-click">
      <thead><tr><th>入金日</th><th class="num">金額</th><th>方法</th><th>請求番号</th><th>取引先</th><th>メモ</th><th>登録者</th></tr></thead>
      <tbody>${data.rows.map(
        (p) => html`<tr data-href="#/invoices/${p.document_id}">
          <td class="nowrap">${slashDate(p.paid_on)}</td>
          <td class="num strong">${yen(p.amount)}</td>
          <td>${p.method}</td>
          <td class="mono"><a href="#/invoices/${p.document_id}">${p.number}</a></td>
          <td class="ellipsis">${p.client_name}</td>
          <td class="muted small ellipsis">${p.note}</td>
          <td class="muted small">${p.created_by_name || ''}</td>
        </tr>`,
      )}</tbody>
      <tfoot><tr><td class="muted">合計</td><td class="num strong">${yen(data.sums.amount)}</td><td colspan="5"></td></tr></tfoot>
    </table>${pager(data)}`);
  }
  const reload = () => load().catch(errorToast);

  ctx.el.addEventListener('click', (e) => {
    const pr = e.target.closest('[data-preset]');
    if (pr) {
      const r = presetRange(pr.dataset.preset);
      f.from = r ? iso(r[0]) : '';
      f.to = r ? iso(r[1]) : '';
      $('[name=from]', ctx.el).value = f.from;
      $('[name=to]', ctx.el).value = f.to;
      f.page = 1;
      return reload();
    }
    if (e.target.closest('[data-csv]')) return download(`/api/export/payments.csv${qs({ from: f.from, to: f.to, q: f.q, client_id: f.client_id })}`);
    const p = e.target.closest('[data-page]');
    if (p) return (f.page = Number(p.dataset.page)), reload();
    const tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a')) location.hash = tr.dataset.href;
  });
  const search = debounce(reload);
  $('[name=q]', ctx.el).addEventListener('input', (e) => ((f.q = e.target.value), (f.page = 1), search()));
  for (const n of ['from', 'to', 'client_id']) {
    $(`[name=${n}]`, ctx.el).addEventListener('change', (e) => ((f[n] = e.target.value), (f.page = 1), reload()));
  }
  await load();
}

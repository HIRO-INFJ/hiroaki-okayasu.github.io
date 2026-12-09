import { html, raw, api, yen, shortYen, slashDate, $, badge, icon, canEdit, emptyState, esc } from '../lib.js';
import { isOverdue } from '../calc.js';

const SERIES = [
  { key: 'billed', label: '請求額（税込）', color: 'var(--series-1)' },
  { key: 'received', label: '入金額', color: 'var(--series-2)' },
];

function niceMax(v) {
  if (v <= 0) return 10000;
  const p = 10 ** Math.floor(Math.log10(v));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}

/** 月ごとの請求と入金の棒グラフ（2本ずつ並べる） */
function renderChart(box, months) {
  const W = Math.max(320, box.clientWidth);
  const H = 240;
  const pad = { l: 52, r: 8, t: 12, b: 28 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const max = niceMax(Math.max(...months.flatMap((m) => [m.billed, m.received])));
  const y = (v) => pad.t + ih - (Math.max(0, v) / max) * ih;
  const band = iw / months.length;
  const barW = Math.max(4, Math.min(18, (band - 10) / 2));
  const gap = 2;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((r) => r * max);
  const bar = (x, v, color) => {
    if (v <= 0) return '';
    const top = y(v);
    const h = pad.t + ih - top;
    const r = Math.min(4, h, barW / 2);
    // 上の角だけ丸め、下は基準線にそろえる
    return `<path d="M${x},${pad.t + ih} V${top + r} Q${x},${top} ${x + r},${top} H${x + barW - r} Q${x + barW},${top} ${x + barW},${top + r} V${pad.t + ih} Z" fill="${color}"/>`;
  };
  let svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="直近12か月の請求額と入金額">`;
  for (const t of ticks) {
    svg += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${y(t)}" y2="${y(t)}" class="grid-line"/>`;
    svg += `<text x="${pad.l - 8}" y="${y(t) + 4}" text-anchor="end" class="axis-text">${t === 0 ? '0' : esc(shortYen(t))}</text>`;
  }
  months.forEach((m, i) => {
    const cx = pad.l + band * i + band / 2;
    svg += bar(cx - barW - gap / 2, m.billed, SERIES[0].color);
    svg += bar(cx + gap / 2, m.received, SERIES[1].color);
    const [yy, mm] = m.month.split('-').map(Number);
    const showYear = i === 0 || mm === 1;
    if (band > 34 || i % 2 === 0) {
      svg += `<text x="${cx}" y="${H - 8}" text-anchor="middle" class="axis-text">${showYear ? `${String(yy).slice(2)}/` : ''}${mm}月</text>`;
    }
    svg += `<rect x="${pad.l + band * i}" y="${pad.t}" width="${band}" height="${ih}" class="hit" data-i="${i}"/>`;
  });
  svg += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${pad.t + ih}" y2="${pad.t + ih}" class="base-line"/>`;
  svg += '</svg><div class="tip" hidden></div>';
  box.innerHTML = svg;

  const tip = $('.tip', box);
  box.onmousemove = (e) => {
    const hit = e.target.closest('.hit');
    box.querySelectorAll('.hit.on').forEach((h) => h !== hit && h.classList.remove('on'));
    if (!hit) return (tip.hidden = true);
    hit.classList.add('on');
    const m = months[Number(hit.dataset.i)];
    const [yy, mm] = m.month.split('-').map(Number);
    tip.innerHTML = String(html`<div class="tip-title">${yy}年${mm}月</div>
      ${SERIES.map((s) => html`<div class="tip-row"><span class="key" style="background:${raw(s.color)}"></span>${s.label}<strong>${yen(m[s.key])}</strong></div>`)}`);
    tip.hidden = false;
    const rect = box.getBoundingClientRect();
    const x = e.clientX - rect.left;
    tip.style.left = `${Math.min(rect.width - tip.offsetWidth - 4, Math.max(4, x + 14))}px`;
    tip.style.top = `${Math.max(0, e.clientY - rect.top - tip.offsetHeight - 10)}px`;
  };
  box.onmouseleave = () => {
    tip.hidden = true;
    box.querySelectorAll('.hit.on').forEach((h) => h.classList.remove('on'));
  };
}

export async function dashboardView(ctx) {
  ctx.title('ダッシュボード');
  const d = await api('/api/dashboard');
  if (!ctx.alive()) return;
  const [, mm] = d.this_month.month.split('-').map(Number);
  const diff = d.this_month.billed - d.last_month.billed;
  const empty = d.months.every((m) => !m.billed && !m.received) && !d.outstanding.n;

  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head">
      <div><h1>ダッシュボード</h1><p class="muted">${slashDate(d.today)} 時点</p></div>
      ${canEdit()
        ? html`<div class="page-actions">
            <a class="btn" href="#/quotes/new">${icon('plus')}見積書</a>
            <a class="btn btn-primary" href="#/invoices/new">${icon('plus')}請求書を作成</a>
          </div>`
        : ''}
    </header>

    <div class="tiles">
      <a class="tile" href="#/invoices?from=${d.this_month.month}-01">
        <div class="tile-label">${mm}月の請求額</div>
        <div class="tile-value">${yen(d.this_month.billed)}</div>
        <div class="tile-sub">先月 ${yen(d.last_month.billed)}${d.last_month.billed || d.this_month.billed ? html`（${diff >= 0 ? '+' : ''}${yen(diff)}）` : ''}</div>
      </a>
      <a class="tile" href="#/payments">
        <div class="tile-label">${mm}月の入金額</div>
        <div class="tile-value">${yen(d.this_month.received)}</div>
        <div class="tile-sub">先月 ${yen(d.last_month.received)}</div>
      </a>
      <a class="tile" href="#/invoices?status=unpaid">
        <div class="tile-label">未回収の残高</div>
        <div class="tile-value">${yen(d.outstanding.amount)}</div>
        <div class="tile-sub">${d.outstanding.n}件の請求書</div>
      </a>
      <a class="tile ${d.overdue.n ? 'tile-danger' : ''}" href="#/invoices?status=overdue">
        <div class="tile-label">${d.overdue.n ? html`<span class="dot-danger" aria-hidden="true">!</span>` : ''}期限を過ぎた残高</div>
        <div class="tile-value">${yen(d.overdue.amount)}</div>
        <div class="tile-sub">${d.overdue.n ? `${d.overdue.n}件（要対応）` : 'なし'}</div>
      </a>
    </div>

    ${d.recurring_drafts
      ? html`<a class="notice notice-link" href="#/invoices?status=draft">${icon('repeat')}定期請求から作成された下書きが ${d.recurring_drafts} 件あります。内容を確認して発行してください。</a>`
      : ''}

    ${empty
      ? html`<section class="card card-pad onboarding">
          <h2 class="card-title">ご利用開始までの手順</h2>
          <ol class="steps">
            <li><a href="#/settings">自社情報と振込先を設定</a><span class="muted small">請求書に記載する社名・登録番号・振込先</span></li>
            <li><a href="#/clients">取引先を登録</a><span class="muted small">請求書の作成画面からも登録できます</span></li>
            <li><a href="#/items">よく使う品目を登録（任意）</a></li>
            <li><a href="#/invoices/new">請求書を作成して発行</a><span class="muted small">「印刷・PDF」からPDFで保存できます</span></li>
          </ol>
        </section>`
      : ''}

    <section class="card card-pad">
      <div class="card-head-flat">
        <h2 class="card-title">直近12か月の請求と入金</h2>
        <div class="legend">${SERIES.map((s) => html`<span><i style="background:${raw(s.color)}"></i>${s.label}</span>`)}
          <button class="btn btn-sm btn-ghost" data-table-toggle aria-pressed="false">表で表示</button></div>
      </div>
      <div class="chart" data-chart></div>
      <div class="table-wrap" data-chart-table hidden>
        <table class="table table-compact">
          <thead><tr><th>月</th><th class="num">請求額（税込）</th><th class="num">入金額</th></tr></thead>
          <tbody>${d.months.map((m) => html`<tr><td>${m.month.replace('-', '年')}月</td><td class="num">${yen(m.billed)}</td><td class="num">${yen(m.received)}</td></tr>`)}</tbody>
        </table>
      </div>
    </section>

    <div class="two-col">
      <section class="card">
        <div class="card-head"><h2 class="card-title">入金予定（支払期限順）</h2><a class="small" href="#/invoices?status=unpaid&sort=due_date_asc">すべて表示</a></div>
        ${d.due_soon.length
          ? html`<div class="table-wrap"><table class="table table-click">
              <thead><tr><th>期限</th><th>取引先</th><th class="num">残高</th><th>状態</th></tr></thead>
              <tbody>${d.due_soon.map(
                (x) => html`<tr data-href="#/invoices/${x.id}">
                  <td class="nowrap ${isOverdue(x.display_status) ? 'text-danger strong' : ''}">${slashDate(x.due_date)}</td>
                  <td class="ellipsis"><a href="#/invoices/${x.id}">${x.client_name}</a><div class="muted small mono">${x.number}</div></td>
                  <td class="num">${yen(x.amount_due - x.paid_amount)}</td>
                  <td>${badge(x.display_status)}</td>
                </tr>`,
              )}</tbody>
            </table></div>`
          : emptyState('入金予定の請求書はありません', 'すべて回収済みです')}
      </section>
      <div class="stack">
        <section class="card">
          <div class="card-head"><h2 class="card-title">未回収額の多い取引先</h2></div>
          ${d.top_clients.length
            ? html`<ul class="rank">${d.top_clients.map(
                (c) => html`<li><a href="#/clients/${c.client_id}">${c.client_name}</a><span class="muted small">${c.n}件</span><strong>${yen(c.balance)}</strong></li>`,
              )}</ul>`
            : html`<p class="muted card-pad">ありません</p>`}
        </section>
        ${d.upcoming_recurring.length
          ? html`<section class="card">
              <div class="card-head"><h2 class="card-title">定期請求の予定</h2><a class="small" href="#/recurring">すべて表示</a></div>
              <ul class="rank">${d.upcoming_recurring.map(
                (r) => html`<li><a href="#/recurring/${r.id}">${r.name}</a><span class="muted small">${r.client_name}</span><strong class="nowrap">${slashDate(r.next_run)}</strong></li>`,
              )}</ul>
            </section>`
          : ''}
        <section class="card">
          <div class="card-head"><h2 class="card-title">最近の操作</h2></div>
          ${d.activity.length
            ? html`<ul class="activity">${d.activity.map(
                (a) => html`<li><span>${a.summary}</span><span class="muted small">${a.user_name || '自動'} ・ ${a.created_at.slice(5, 16).replace('-', '/')}</span></li>`,
              )}</ul>`
            : html`<p class="muted card-pad">まだありません</p>`}
        </section>
      </div>
    </div>
  </div>`);

  const chartBox = $('[data-chart]', ctx.el);
  const draw = () => ctx.alive() && renderChart(chartBox, d.months);
  draw();
  const ro = new ResizeObserver(() => (ctx.alive() ? draw() : ro.disconnect()));
  ro.observe(chartBox);

  ctx.el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-table-toggle]');
    if (t) {
      const tableEl = $('[data-chart-table]', ctx.el);
      tableEl.hidden = !tableEl.hidden;
      chartBox.hidden = !tableEl.hidden;
      t.setAttribute('aria-pressed', String(!tableEl.hidden));
      t.textContent = tableEl.hidden ? '表で表示' : 'グラフで表示';
      if (tableEl.hidden) draw();
      return;
    }
    const tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a')) location.hash = tr.dataset.href;
  });
}

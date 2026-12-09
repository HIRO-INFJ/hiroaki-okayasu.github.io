import {
  html, raw, api, yen, slashDate, $, debounce, qs, toast, errorToast, confirmDialog, formDialog, badge, pager,
  emptyState, field, options, icon, canEdit, getSettings, reloadView,
} from '../lib.js';
import { DUE_RULES } from '../calc.js';

function clientForm(c, settings) {
  const defLabel = DUE_RULES[settings.default_due_rule] || settings.default_due_rule;
  return html`<div class="grid grid-2">
    ${field('取引先名', html`<input name="name" value="${c.name || ''}" required placeholder="株式会社〇〇" />`, { required: true })}
    ${field('ふりがな', html`<input name="kana" value="${c.kana || ''}" placeholder="かぶしきがいしゃ〇〇" />`, { hint: '一覧の並び順に使用します' })}
    ${field('敬称', html`<select name="honorific">${options([['御中', '御中（法人・団体宛）'], ['様', '様（個人宛）'], ['', 'なし']], c.honorific ?? '御中')}</select>`)}
    ${field('支払条件', html`<select name="payment_terms">${options([['', `自社の標準設定（${defLabel}）`], ...Object.entries(DUE_RULES)], c.payment_terms || '')}</select>`)}
    ${field('部署', html`<input name="department" value="${c.department || ''}" />`)}
    ${field('担当者', html`<input name="contact_name" value="${c.contact_name || ''}" placeholder="担当者名" />`, { hint: '書類に「〇〇 様」と記載されます' })}
    ${field('メールアドレス', html`<input name="email" type="email" value="${c.email || ''}" />`)}
    ${field('電話番号', html`<input name="phone" value="${c.phone || ''}" />`)}
    ${field('郵便番号', html`<input name="postal_code" value="${c.postal_code || ''}" placeholder="123-4567" />`)}
    ${field('住所', html`<input name="address" value="${c.address || ''}" />`)}
    ${field('メモ', html`<textarea name="note" rows="2">${c.note || ''}</textarea>`, { span: 2, hint: '社内用のメモです。書類には記載されません' })}
    ${c.id ? html`<label class="check span-2"><input type="checkbox" name="archived" ${c.archived ? raw('checked') : ''} /> 利用停止にする（一覧と選択肢に表示されなくなります）</label>` : ''}
  </div>`;
}

/** 取引先の登録・編集ダイアログ。保存した取引先を返す（やめたら null） */
export async function openClientDialog(c = {}) {
  const settings = await getSettings();
  return formDialog({
    title: c.id ? '取引先を編集' : '取引先を登録',
    body: clientForm(c, settings),
    wide: true,
    onSubmit: async (v) => {
      const saved = c.id ? await api(`/api/clients/${c.id}`, { method: 'PUT', body: v }) : await api('/api/clients', { method: 'POST', body: v });
      toast(c.id ? '保存しました' : `「${saved.name}」を登録しました`);
      return saved;
    },
  });
}

export async function clientListView(ctx) {
  ctx.title('取引先');
  const f = { q: ctx.query.get('q') || '', archived: ctx.query.get('archived') || '', page: 1 };
  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head">
      <h1>取引先</h1>
      <div class="page-actions">${canEdit() ? html`<button class="btn btn-primary" data-new>${icon('plus')}取引先を登録</button>` : ''}</div>
    </header>
    <div class="filters">
      <label class="search">${icon('search')}<input type="search" name="q" value="${f.q}" placeholder="名前・ふりがな・担当者で検索" aria-label="検索" /></label>
      <label class="check"><input type="checkbox" name="archived" ${f.archived ? raw('checked') : ''} /> 利用停止中の取引先を表示</label>
    </div>
    <div class="card table-card"><div class="table-wrap" data-table></div></div>
  </div>`);
  const tableEl = $('[data-table]', ctx.el);

  async function load() {
    history.replaceState(null, '', `#/clients${qs({ q: f.q, archived: f.archived })}`);
    const data = await api(`/api/clients${qs(f)}`);
    if (!ctx.alive()) return;
    if (!data.rows.length) {
      tableEl.innerHTML = String(
        emptyState(f.q ? '見つかりませんでした' : '取引先が登録されていません', f.q ? '' : '請求先となる取引先を登録してください',
          !f.q && canEdit() ? html`<button class="btn btn-primary" data-new>${icon('plus')}取引先を登録</button>` : ''),
      );
      return;
    }
    tableEl.innerHTML = String(html`<table class="table table-click">
      <thead><tr><th>取引先名</th><th>担当者</th><th>連絡先</th><th class="num">請求件数</th><th>最終請求日</th><th class="num">未回収</th></tr></thead>
      <tbody>${data.rows.map(
        (c) => html`<tr data-href="#/clients/${c.id}">
          <td><a href="#/clients/${c.id}">${c.name}</a>${c.kana ? html`<div class="muted small">${c.kana}</div>` : ''}</td>
          <td>${c.contact_name}</td>
          <td class="small">${c.email}${c.email && c.phone ? html`<br />` : ''}${c.phone}</td>
          <td class="num">${c.invoice_count}</td>
          <td>${slashDate(c.last_issue_date)}</td>
          <td class="num ${c.balance > 0 ? 'strong' : 'muted'}">${c.balance > 0 ? yen(c.balance) : '—'}</td>
        </tr>`,
      )}</tbody>
    </table>${pager(data)}`);
  }

  ctx.el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-new]')) {
      const c = await openClientDialog();
      if (c) location.hash = `#/clients/${c.id}`;
      return;
    }
    const p = e.target.closest('[data-page]');
    if (p) return (f.page = Number(p.dataset.page)), load().catch(errorToast);
    const tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a')) location.hash = tr.dataset.href;
  });
  const search = debounce(() => load().catch(errorToast));
  $('[name=q]', ctx.el).addEventListener('input', (e) => ((f.q = e.target.value), (f.page = 1), search()));
  $('[name=archived]', ctx.el).addEventListener('change', (e) => ((f.archived = e.target.checked ? '1' : ''), (f.page = 1), load().catch(errorToast)));
  await load();
}

export async function clientDetailView(ctx) {
  const id = Number(ctx.params.id);
  const [c, invoices, quotes, settings] = await Promise.all([
    api(`/api/clients/${id}`),
    api(`/api/documents${qs({ kind: 'invoice', client_id: id, per: 100 })}`),
    api(`/api/documents${qs({ kind: 'quote', client_id: id, per: 20 })}`),
    getSettings(),
  ]);
  if (!ctx.alive()) return;
  ctx.title(c.name);
  const s = c.stats;
  const docTable = (rows, path, inv) =>
    rows.length
      ? html`<table class="table table-click">
          <thead><tr><th>番号</th><th>件名</th><th>発行日</th><th>${inv ? '支払期限' : '有効期限'}</th><th class="num">合計</th>${inv ? html`<th class="num">残高</th>` : ''}<th>状態</th></tr></thead>
          <tbody>${rows.map(
            (d) => html`<tr data-href="#/${path}/${d.id}">
              <td class="mono"><a href="#/${path}/${d.id}">${d.number}</a></td>
              <td class="ellipsis muted">${d.title}</td>
              <td>${slashDate(d.issue_date)}</td>
              <td>${slashDate(d.due_date)}</td>
              <td class="num">${yen(d.total)}</td>
              ${inv ? html`<td class="num">${d.status === 'issued' ? yen(d.amount_due - d.paid_amount) : '—'}</td>` : ''}
              <td>${badge(d.display_status)}</td>
            </tr>`,
          )}</tbody>
        </table>`
      : html`<p class="muted card-pad">まだありません</p>`;

  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head">
      <div>
        <a class="back" href="#/clients">${icon('back')}取引先</a>
        <h1>${c.name} <span class="muted h-sub">${c.honorific}</span> ${c.archived ? html`<span class="badge badge-muted">利用停止</span>` : ''}</h1>
        ${c.kana ? html`<p class="muted">${c.kana}</p>` : ''}
      </div>
      <div class="page-actions">
        ${canEdit()
          ? html`<button class="btn" data-edit>${icon('edit')}編集</button>
              ${!c.stats.invoice_count ? html`<button class="btn" data-del>削除</button>` : ''}
              <a class="btn" href="#/quotes/new?client=${c.id}">見積書を作成</a>
              <a class="btn btn-primary" href="#/invoices/new?client=${c.id}">${icon('plus')}請求書を作成</a>`
          : ''}
      </div>
    </header>
    <div class="tiles tiles-3">
      <div class="tile"><div class="tile-label">請求累計（税込）</div><div class="tile-value">${yen(s.billed_total)}</div><div class="tile-sub">${s.invoice_count}件（下書き・取消を除く）</div></div>
      <div class="tile"><div class="tile-label">入金済み</div><div class="tile-value">${yen(s.paid_total)}</div></div>
      <div class="tile ${s.balance > 0 ? 'tile-accent' : ''}"><div class="tile-label">未回収</div><div class="tile-value">${yen(s.balance)}</div></div>
    </div>
    <div class="two-col two-col-side">
      <section class="card">
        <h2 class="card-title card-pad-x">請求書</h2>
        <div class="table-wrap">${docTable(invoices.rows, 'invoices', true)}</div>
        <h2 class="card-title card-pad-x">見積書</h2>
        <div class="table-wrap">${docTable(quotes.rows, 'quotes', false)}</div>
      </section>
      <section class="card card-pad">
        <h2 class="card-title">連絡先</h2>
        <dl class="kv kv-small">
          ${c.department ? html`<div><dt>部署</dt><dd>${c.department}</dd></div>` : ''}
          <div><dt>担当者</dt><dd>${c.contact_name || '—'}</dd></div>
          <div><dt>メール</dt><dd>${c.email ? html`<a href="mailto:${c.email}">${c.email}</a>` : '—'}</dd></div>
          <div><dt>電話</dt><dd>${c.phone || '—'}</dd></div>
          <div><dt>住所</dt><dd>${c.postal_code ? `〒${c.postal_code} ` : ''}${c.address || '—'}</dd></div>
          <div><dt>支払条件</dt><dd>${c.payment_terms ? DUE_RULES[c.payment_terms] || c.payment_terms : `自社の設定（${DUE_RULES[settings.default_due_rule] || ''}）`}</dd></div>
          ${c.note ? html`<div><dt>メモ</dt><dd class="pre">${c.note}</dd></div>` : ''}
        </dl>
      </section>
    </div>
  </div>`);

  ctx.el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-edit]')) {
      const saved = await openClientDialog(c);
      if (saved) reloadView();
      return;
    }
    if (e.target.closest('[data-del]')) {
      if (await confirmDialog({ title: `「${c.name}」を削除しますか？`, message: 'この操作は取り消せません。', ok: '削除する', danger: true })) {
        try {
          await api(`/api/clients/${id}`, { method: 'DELETE' });
          toast('削除しました');
          location.hash = '#/clients';
        } catch (err) {
          errorToast(err);
        }
      }
      return;
    }
    const tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a')) location.hash = tr.dataset.href;
  });
}

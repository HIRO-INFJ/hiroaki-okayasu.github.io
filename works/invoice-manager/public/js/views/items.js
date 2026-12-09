import { html, raw, api, yen, slashDate, $, $$, debounce, qs, toast, errorToast, confirmDialog, formDialog, emptyState, field, options, icon, canEdit, getSettings, reloadView } from '../lib.js';
import { TAX_RATES } from '../calc.js';

const rateLabel = (r) => TAX_RATES.find((t) => t.rate === r)?.label || `${r}%`;

async function openItemDialog(it = {}, categories = []) {
  const settings = await getSettings();
  const done = formDialog({
    title: it.id ? '品目を編集' : '品目を登録',
    body: html`<div class="grid grid-2">
      ${field('品目名', html`<input name="name" value="${it.name || ''}" required placeholder="例：Webサイト保守（月額）" />`, { required: true, span: 2 })}
      ${field(
        '分類',
        html`<input name="category" value="${it.category || ''}" placeholder="例：保守" autocomplete="off" />
          ${categories.length
            ? html`<div class="pick-row" role="group" aria-label="登録済みの分類">
                ${categories.map((c) => html`<button type="button" class="tag${c === it.category ? ' active' : ''}" data-pick="${c}">${c}</button>`)}
              </div>`
            : ''}`,
        { span: 2, hint: categories.length ? '登録済みの分類を押すと入力されます。新しい分類は直接入力してください' : '一覧で絞り込むときに使います' },
      )}
      ${field('単価（税抜）', html`<input name="unit_price" value="${it.unit_price ?? ''}" inputmode="numeric" class="num" placeholder="0" />`)}
      ${field('単位', html`<input name="unit" value="${it.unit || ''}" placeholder="式・時間・個 など" />`)}
      ${field('税率', html`<select name="tax_rate">${options(TAX_RATES.map((t) => [t.rate, t.label]), it.tax_rate ?? settings.default_tax_rate)}</select>`)}
      ${field('メモ', html`<input name="note" value="${it.note || ''}" />`, { span: 2 })}
      ${it.id ? html`<label class="check span-2"><input type="checkbox" name="archived" ${it.archived ? raw('checked') : ''} /> 利用停止にする（入力候補に表示されなくなります）</label>` : ''}
    </div>`,
    onSubmit: async (v) => {
      const saved = it.id ? await api(`/api/items/${it.id}`, { method: 'PUT', body: v }) : await api('/api/items', { method: 'POST', body: v });
      toast('保存しました');
      return saved;
    },
  });
  // 登録済みの分類を押したら入力する（入力中の文字と同じ分類は選択中にする）
  const dialog = [...document.querySelectorAll('dialog[open]')].pop();
  const input = dialog?.querySelector('[name=category]');
  if (input) {
    const mark = () => dialog.querySelectorAll('[data-pick]').forEach((b) => b.classList.toggle('active', b.dataset.pick === input.value.trim()));
    dialog.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pick]');
      if (!b) return;
      input.value = input.value.trim() === b.dataset.pick ? '' : b.dataset.pick; // もう一度押すと外す
      mark();
    });
    input.addEventListener('input', mark);
  }
  return done;
}

const SORTS = [
  ['name', '名前順'],
  ['usage', 'よく使う順'],
  ['recent', '最近使った順'],
  ['price', '単価の高い順'],
];
const UNCATEGORIZED = '__none';

export async function itemsView(ctx) {
  ctx.title('品目');
  const f = {
    q: ctx.query.get('q') || '',
    category: ctx.query.get('category') || '',
    sort: SORTS.some(([k]) => k === ctx.query.get('sort')) ? ctx.query.get('sort') : 'name',
    all: ctx.query.get('all') === '1',
  };
  const items = await api(`/api/items?stats=1${f.all ? '&all=1' : ''}`);
  if (!ctx.alive()) return;
  const edit = canEdit();
  const categories = [...new Set(items.map((it) => it.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ja'));
  const hasUncategorized = items.some((it) => !it.category);
  if (f.category && f.category !== UNCATEGORIZED && !categories.includes(f.category)) f.category = '';
  const query = (over = {}) => {
    const x = { ...f, ...over };
    return qs({ q: x.q, category: x.category, sort: x.sort === 'name' ? '' : x.sort, all: x.all ? '1' : '' });
  };

  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head">
      <div>
        <h1>品目</h1>
        <p class="muted">よく使う作業や商品を登録しておくと、明細に品目名を入力するだけで単価と税率が自動入力されます。</p>
      </div>
      <div class="page-actions">${edit ? html`<button class="btn btn-primary" data-new>${icon('plus')}品目を登録</button>` : ''}</div>
    </header>
    ${items.length
      ? html`${categories.length
          ? html`<div class="chips" role="tablist">
              <button class="chip" data-cat="" role="tab">すべて</button>
              ${categories.map((c) => html`<button class="chip" data-cat="${c}" role="tab">${c}</button>`)}
              ${hasUncategorized ? html`<button class="chip" data-cat="${UNCATEGORIZED}" role="tab">未分類</button>` : ''}
            </div>`
          : ''}
        <div class="filters">
          <label class="search">${icon('search')}<input type="search" name="q" value="${f.q}" placeholder="品目名・分類・メモで検索" aria-label="検索" /></label>
          <select name="sort" aria-label="並べ替え">${options(SORTS, f.sort)}</select>
          <a class="check" data-all href="#/items${query({ all: !f.all })}">${f.all ? '利用中の品目のみ表示' : '利用停止中の品目も表示'}</a>
          <span class="muted small" data-count></span>
        </div>
        <div class="card table-card"><div class="table-wrap" data-table></div></div>`
      : html`<div class="card table-card">${emptyState('品目が登録されていません', '品目を登録しなくても請求書は作成できます。', edit ? html`<button class="btn btn-primary" data-new>${icon('plus')}品目を登録</button>` : '')}</div>`}
  </div>`);

  const tableEl = $('[data-table]', ctx.el);

  function visible() {
    const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = items.filter((it) => {
      if (f.category === UNCATEGORIZED ? it.category : f.category && it.category !== f.category) return false;
      const text = `${it.name} ${it.category} ${it.note}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
    const byName = (a, b) => a.name.localeCompare(b.name, 'ja');
    const cmp = {
      name: byName,
      usage: (a, b) => b.use_count - a.use_count || byName(a, b),
      recent: (a, b) => (b.last_used || '').localeCompare(a.last_used || '') || byName(a, b),
      price: (a, b) => b.unit_price - a.unit_price || byName(a, b),
    }[f.sort];
    // 利用停止の品目は下にまとめる
    return list.sort((a, b) => a.archived - b.archived || cmp(a, b));
  }

  function render() {
    if (!tableEl) return;
    history.replaceState(null, '', `#/items${query()}`);
    $('[data-all]', ctx.el).href = `#/items${query({ all: !f.all })}`;
    $$('[data-cat]', ctx.el).forEach((c) => c.classList.toggle('active', c.dataset.cat === f.category));
    const list = visible();
    $('[data-count]', ctx.el).textContent = `${list.length} / ${items.length}件`;
    if (!list.length) {
      tableEl.innerHTML = String(emptyState('条件に合う品目はありません', '検索条件や分類を変更してください'));
      return;
    }
    tableEl.innerHTML = String(html`<table class="table">
      <thead><tr><th>品目名</th><th>分類</th><th class="num">単価（税抜）</th><th>単位</th><th>税率</th><th class="num">使用回数</th><th>最終使用日</th><th>メモ</th><th></th></tr></thead>
      <tbody>${list.map(
        (it) => html`<tr class="${it.archived ? 'row-muted' : ''}">
          <td>${it.name}${it.archived ? html` <span class="badge badge-muted">利用停止</span>` : ''}</td>
          <td>${it.category ? html`<button class="tag" data-cat="${it.category}" title="この分類で絞り込む">${it.category}</button>` : html`<span class="muted">—</span>`}</td>
          <td class="num">${yen(it.unit_price)}</td>
          <td>${it.unit}</td>
          <td>${rateLabel(it.tax_rate)}</td>
          <td class="num">${it.use_count ? `${it.use_count}回` : html`<span class="muted">未使用</span>`}</td>
          <td class="nowrap">${it.last_used ? slashDate(it.last_used) : html`<span class="muted">—</span>`}</td>
          <td class="muted small wrap">${it.note}</td>
          <td class="row-actions">${edit
            ? html`<button class="btn btn-sm" data-edit="${it.id}">編集</button>
                <button class="icon-btn danger" data-del="${it.id}" title="削除">${icon('x')}</button>`
            : ''}</td>
        </tr>`,
      )}</tbody>
    </table>`);
  }

  const onSearch = debounce(render, 150);
  $('[name=q]', ctx.el)?.addEventListener('input', (e) => {
    f.q = e.target.value;
    onSearch();
  });
  $('[name=sort]', ctx.el)?.addEventListener('change', (e) => {
    f.sort = e.target.value;
    render();
  });

  ctx.el.addEventListener('click', async (e) => {
    const cat = e.target.closest('[data-cat]');
    if (cat) {
      f.category = cat.dataset.cat;
      render();
      return;
    }
    if (e.target.closest('[data-new]')) {
      if (await openItemDialog({ category: f.category === UNCATEGORIZED ? '' : f.category }, categories)) reloadView();
      return;
    }
    const ed = e.target.closest('[data-edit]');
    if (ed) {
      if (await openItemDialog(items.find((x) => x.id === Number(ed.dataset.edit)), categories)) reloadView();
      return;
    }
    const del = e.target.closest('[data-del]');
    if (del) {
      const it = items.find((x) => x.id === Number(del.dataset.del));
      const used = it.use_count ? `これまで ${it.use_count}回 明細で使われています。` : '';
      if (!(await confirmDialog({ title: `「${it.name}」を削除しますか？`, message: `${used}作成済みの請求書の明細には影響しません。候補から外すだけなら「利用停止」も使えます。`, ok: '削除する', danger: true }))) return;
      try {
        await api(`/api/items/${it.id}`, { method: 'DELETE' });
        toast('削除しました');
        reloadView();
      } catch (err) {
        errorToast(err);
      }
    }
  });
  render();
}

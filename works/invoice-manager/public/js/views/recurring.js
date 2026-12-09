import {
  html, raw, api, yen, slashDate, jpDate, $, toast, errorToast, confirmDialog, badge, emptyState, field, options, icon,
  canEdit, getSettings, showFieldError, reloadView,
} from '../lib.js';
import {
  INTERVALS, RUN_DAYS, ROUNDING, scheduleDate, nextRunDate, addMonths, fillPlaceholders, dueDateFor, today, scheduleLabel,
} from '../calc.js';
import { linesCard, mountLines, blankLine } from './lines-editor.js';
import { openClientDialog } from './clients.js';

const PLACEHOLDER_HINT = '{年} {月} {前月} {翌月} は、作成日の年月に置き換わります（例：12月1日作成 →「{前月}月分」は「11月分」）';

const statusBadge = (t) =>
  t.active ? html`<span class="badge badge-green">有効</span>` : html`<span class="badge badge-muted">停止中</span>`;

// ================= 一覧 =================
export async function recurringListView(ctx) {
  ctx.title('定期請求');
  const rows = await api('/api/recurring');
  if (!ctx.alive()) return;
  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head">
      <div>
        <h1>定期請求</h1>
        <p class="muted">登録した内容で、指定した日に請求書を自動作成します。保守契約や月額の利用料など、毎月同じ請求に使います。</p>
      </div>
      <div class="page-actions">${canEdit() ? html`<a class="btn btn-primary" href="#/recurring/new">${icon('plus')}定期請求を登録</a>` : ''}</div>
    </header>
    <div class="card table-card"><div class="table-wrap">
      ${rows.length
        ? html`<table class="table table-click">
            <thead><tr><th>名前</th><th>取引先</th><th>作成のタイミング</th><th>次回作成日</th><th class="num">1回の請求額</th><th>作成後の状態</th><th class="num">作成数</th><th>状態</th></tr></thead>
            <tbody>${rows.map(
              (t) => html`<tr data-href="#/recurring/${t.id}" class="${t.active ? '' : 'row-muted'}">
                <td><a href="#/recurring/${t.id}">${t.name}</a></td>
                <td class="ellipsis">${t.client_name}</td>
                <td class="nowrap">${scheduleLabel(t.interval_months, t.day_of_month)}</td>
                <td class="nowrap">${t.active ? slashDate(t.next_run) : '—'}</td>
                <td class="num">${yen(t.amount_due)}</td>
                <td>${t.auto_issue ? '発行済み' : '下書き'}</td>
                <td class="num">${t.created_count}</td>
                <td>${statusBadge(t)}</td>
              </tr>`,
            )}</tbody>
          </table>`
        : emptyState(
            '定期請求は登録されていません',
            '毎月同じ内容の請求書を、決まった日に自動で作成できます。既存の請求書の「その他」→「定期請求に登録」からも登録できます。',
            canEdit() ? html`<a class="btn btn-primary" href="#/recurring/new">${icon('plus')}定期請求を登録</a>` : '',
          )}
    </div></div>
  </div>`);
  ctx.el.addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a')) location.hash = tr.dataset.href;
  });
}

// ================= 登録・編集 =================

/** 請求書の件名にある「11月分」などを、作成日から見た {前月} などに置き換える */
function toTemplate(text, issueDate) {
  const m = Number(issueDate.slice(5, 7));
  const prev = m === 1 ? 12 : m - 1;
  const next = m === 12 ? 1 : m + 1;
  return String(text || '').replace(/(\d{1,2})月分/g, (all, n) => {
    const k = Number(n);
    return k === m ? '{月}月分' : k === prev ? '{前月}月分' : k === next ? '{翌月}月分' : all;
  });
}

export async function recurringEditView(ctx) {
  const id = ctx.params.id ? Number(ctx.params.id) : null;
  if (!canEdit()) {
    toast('閲覧のみの権限では登録・編集できません', 'error');
    return location.replace(id ? `#/recurring/${id}` : '#/recurring');
  }
  const fromId = ctx.query.get('from');
  const [settings, clientsRes, items, existing, source] = await Promise.all([
    getSettings(),
    api('/api/clients?per=1000'),
    api('/api/items?stats=1'),
    id ? api(`/api/recurring/${id}`) : null,
    fromId ? api(`/api/documents/${fromId}`) : null,
  ]);
  if (!ctx.alive()) return;
  let clients = clientsRes.rows;
  const t0 = today();

  let state;
  if (existing) {
    state = { ...existing, start_month: existing.next_run.slice(0, 7), end_month: existing.end_month || '' };
  } else if (source) {
    const day = Number(source.issue_date.slice(8, 10));
    state = {
      // 名前には「11月分」などの月を入れない（一覧で見分けるための名前のため）
      name: `${source.client_name} ${String(source.title || '').replace(/\d{1,2}月分\s*/g, '')}`.trim(),
      client_id: source.client_id,
      title: toTemplate(source.title, source.issue_date),
      notes: source.notes,
      withholding_enabled: source.withholding_enabled,
      tax_rounding: source.tax_rounding,
      interval_months: 1,
      day_of_month: day > 28 ? 0 : day,
      start_month: addMonths(source.issue_date.slice(0, 7), 1),
      end_month: '',
      auto_issue: 0,
      lines: source.lines.map((l) => ({ name: toTemplate(l.name, source.issue_date), quantity: l.quantity, unit: l.unit, unit_price: l.unit_price, tax_rate: l.tax_rate })),
    };
  } else {
    state = {
      name: '', client_id: ctx.query.get('client') || '', title: '{前月}月分 ', notes: settings.invoice_notes,
      withholding_enabled: 0, tax_rounding: settings.tax_rounding, interval_months: 1, day_of_month: 1,
      start_month: addMonths(t0.slice(0, 7), 1), end_month: '', auto_issue: 0, lines: [blankLine(settings.default_tax_rate)],
    };
  }
  if (existing && !clients.some((c) => c.id === existing.client_id)) {
    clients = [...clients, { id: existing.client_id, name: existing.client_name, payment_terms: '' }];
  }

  let dirty = false;
  ctx.guard = (silent) => !dirty || (!silent && confirm('保存していない変更があります。このページを離れますか？'));
  ctx.title(existing ? `${existing.name} を編集` : '定期請求を登録');
  const back = existing ? `#/recurring/${id}` : source ? `#/invoices/${source.id}` : '#/recurring';

  const clientOptions = () =>
    html`<option value="">取引先を選択</option>${options(clients.map((c) => [c.id, c.name]), state.client_id)}<option value="__new">＋ 新しい取引先を登録…</option>`;

  ctx.el.innerHTML = String(html`<div class="page page-wide">
    <header class="page-head">
      <div>
        <a class="back" href="${back}">${icon('back')}${existing ? existing.name : source ? source.number : '定期請求'}</a>
        <h1>${existing ? '定期請求を編集' : '定期請求を登録'}</h1>
        ${source ? html`<p class="muted">請求書 ${source.number} の内容をもとに入力しています。</p>` : ''}
      </div>
    </header>
    <form class="editor" novalidate>
      <section class="card card-pad">
        <h2 class="card-title">基本情報</h2>
        <div class="grid grid-4">
          ${field('名前', html`<input name="name" value="${state.name}" required placeholder="例：Webサイト保守契約" />`, { span: 2, required: true, hint: '一覧で見分けるための名前です。書類には記載されません' })}
          ${field('取引先', html`<select name="client_id" required>${clientOptions()}</select>`, { span: 2, required: true })}
          ${field('件名', html`<input name="title" value="${state.title}" placeholder="例：{前月}月分 Webサイト保守" />`, { span: 4, hint: PLACEHOLDER_HINT })}
        </div>
      </section>

      <section class="card card-pad">
        <h2 class="card-title">作成のタイミング</h2>
        <div class="grid grid-4">
          ${field('間隔', html`<select name="interval_months">${options(INTERVALS, state.interval_months)}</select>`)}
          ${field('作成日', html`<select name="day_of_month">${options(RUN_DAYS, state.day_of_month)}</select>`, { hint: '請求日（発行日）になります' })}
          ${field(existing ? '次回の作成月' : '開始月', html`<input type="month" name="start_month" value="${state.start_month}" required />`, { required: true })}
          ${field('終了月', html`<input type="month" name="end_month" value="${state.end_month}" />`, { hint: '空欄の場合は停止するまで続きます' })}
        </div>
        <div class="radio-row">
          <label class="radio-card"><input type="radio" name="auto_issue" value="0" ${!state.auto_issue ? raw('checked') : ''} />
            <span><strong>下書きで作成</strong><span class="muted small">内容を確認してから発行します（おすすめ）</span></span></label>
          <label class="radio-card"><input type="radio" name="auto_issue" value="1" ${state.auto_issue ? raw('checked') : ''} />
            <span><strong>発行済みで作成</strong><span class="muted small">金額が毎回同じで、確認が不要な場合</span></span></label>
        </div>
        <div class="schedule-preview" data-preview></div>
      </section>

      ${linesCard(items, { hint: ' 品目名にも {月} などを使えます。' })}

      <div class="editor-bottom">
        <section class="card card-pad">
          ${field('備考', html`<textarea name="notes" rows="4">${state.notes}</textarea>`)}
          <label class="check"><input type="checkbox" name="withholding_enabled" ${state.withholding_enabled ? raw('checked') : ''} /> 源泉徴収税を差し引く</label>
          <details class="more">
            <summary>計算の設定</summary>
            ${field('消費税の端数', html`<select name="tax_rounding">${options(Object.entries(ROUNDING), state.tax_rounding)}</select>`)}
          </details>
        </section>
        <section class="card card-pad totals" data-totals></section>
      </div>

      <div class="savebar">
        <span class="muted small" data-dirty></span>
        <a class="btn" href="${back}">キャンセル</a>
        <button type="submit" class="btn btn-primary">${existing ? '保存' : '登録'}</button>
      </div>
    </form>
  </div>`);

  const form = $('form', ctx.el);
  const markDirty = () => {
    dirty = true;
    $('[data-dirty]', ctx.el).textContent = '未保存の変更があります';
  };
  const lines = mountLines({
    root: ctx.el,
    state,
    items,
    defaultRate: settings.default_tax_rate,
    totalsEl: $('[data-totals]', ctx.el),
    onChange: () => {
      markDirty();
      renderPreview();
    },
  });

  function renderPreview() {
    const el = $('[data-preview]', ctx.el);
    if (!/^\d{4}-\d{2}$/.test(state.start_month || '')) {
      el.innerHTML = '';
      return;
    }
    const day = Number(state.day_of_month);
    const interval = Number(state.interval_months);
    const rule = clients.find((c) => String(c.id) === String(state.client_id))?.payment_terms || settings.default_due_rule;
    const dates = [];
    let d = scheduleDate(state.start_month, day);
    while (dates.length < 3 && (!state.end_month || d.slice(0, 7) <= state.end_month)) {
      dates.push(d);
      d = nextRunDate(d, interval, day);
    }
    const past = dates.filter((x) => x <= t0).length;
    el.innerHTML = String(html`
      <div class="preview-title">これから作成される請求書</div>
      ${dates.length
        ? html`<table class="table table-compact">
            <thead><tr><th>請求日</th><th>件名</th><th>支払期限</th></tr></thead>
            <tbody>${dates.map((x) => html`<tr class="${x <= t0 ? 'row-now' : ''}"><td class="nowrap">${jpDate(x)}${x <= t0 ? html` <span class="badge badge-amber">保存時に作成</span>` : ''}</td><td>${fillPlaceholders(state.title, x) || html`<span class="muted">（件名なし）</span>`}</td><td class="nowrap">${jpDate(dueDateFor(x, rule))}</td></tr>`)}</tbody>
          </table>`
        : html`<p class="muted small">終了月までに作成される請求書はありません。</p>`}
      ${past ? html`<p class="notice notice-warn small">今日以前の作成日が含まれるため、保存するとすぐに請求書を作成します（過去の月の分もまとめて作成されます）。</p>` : ''}`);
  }

  form.addEventListener('input', (e) => {
    const n = e.target.name;
    if (!n || e.target.closest('[data-lines]')) return;
    if (n === 'withholding_enabled') state[n] = e.target.checked ? 1 : 0;
    else if (n === 'auto_issue') state[n] = Number(e.target.value);
    else if (n !== 'client_id') state[n] = e.target.value;
    markDirty();
    if (n === 'withholding_enabled' || n === 'tax_rounding') lines.renderTotals();
    renderPreview();
  });
  const clientSel = $('[name=client_id]', ctx.el);
  clientSel.addEventListener('change', async () => {
    if (clientSel.value === '__new') {
      const created = await openClientDialog();
      if (created) {
        clients = [...clients, created];
        state.client_id = created.id;
      }
      clientSel.innerHTML = String(clientOptions());
      clientSel.value = String(state.client_id || '');
    } else {
      state.client_id = clientSel.value;
    }
    markDirty();
    renderPreview();
  });

  let saving = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (saving) return;
    saving = true;
    const btn = $('[type=submit]', form);
    btn.disabled = true;
    try {
      const body = { ...state, lines: lines.payload() };
      const res = existing
        ? await api(`/api/recurring/${id}`, { method: 'PUT', body })
        : await api('/api/recurring', { method: 'POST', body });
      dirty = false;
      toast(res.created ? `保存しました。請求書を ${res.created} 件作成しました` : '保存しました');
      location.hash = `#/recurring/${res.id}`;
    } catch (err) {
      errorToast(err);
      showFieldError(form, err);
    } finally {
      saving = false;
      btn.disabled = false;
    }
  });
  renderPreview();
  if (!state.name) $('[name=name]', ctx.el).focus();
}

// ================= 詳細 =================
export async function recurringDetailView(ctx) {
  const id = Number(ctx.params.id);
  const t = await api(`/api/recurring/${id}`);
  if (!ctx.alive()) return;
  ctx.title(t.name);
  const edit = canEdit();
  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head">
      <div>
        <a class="back" href="#/recurring">${icon('back')}定期請求</a>
        <h1>${t.name} ${statusBadge(t)}</h1>
        <p class="muted"><a href="#/clients/${t.client_id}">${t.client_name}</a> ／ ${scheduleLabel(t.interval_months, t.day_of_month)}に作成</p>
      </div>
      ${edit
        ? html`<div class="page-actions">
            <button class="btn" data-toggle>${t.active ? '停止' : '再開'}</button>
            <button class="btn" data-del>削除</button>
            <a class="btn btn-primary" href="#/recurring/${t.id}/edit">${icon('edit')}編集</a>
          </div>`
        : ''}
    </header>
    <div class="tiles tiles-3">
      <div class="tile"><div class="tile-label">次回作成日</div><div class="tile-value tile-value-sm">${t.active ? jpDate(t.next_run) : '停止中'}</div><div class="tile-sub">${t.auto_issue ? '発行済みで作成' : '下書きで作成'}</div></div>
      <div class="tile"><div class="tile-label">1回の請求額（税込）</div><div class="tile-value tile-value-sm">${yen(t.amount_due)}</div><div class="tile-sub">明細 ${t.lines.length}行</div></div>
      <div class="tile"><div class="tile-label">作成済み</div><div class="tile-value tile-value-sm">${t.docs.length}件</div><div class="tile-sub">${t.end_month ? `${t.end_month.replace('-', '年')}月まで` : '終了月なし'}</div></div>
    </div>
    <div class="two-col two-col-side">
      <section class="card">
        <div class="card-head"><h2 class="card-title">作成された請求書</h2></div>
        ${t.docs.length
          ? html`<div class="table-wrap"><table class="table table-click">
              <thead><tr><th>請求番号</th><th>請求日</th><th>支払期限</th><th class="num">請求額</th><th>状態</th></tr></thead>
              <tbody>${t.docs.map(
                (d) => html`<tr data-href="#/invoices/${d.id}">
                  <td class="mono"><a href="#/invoices/${d.id}">${d.number}</a></td>
                  <td>${slashDate(d.issue_date)}</td>
                  <td>${slashDate(d.due_date)}</td>
                  <td class="num">${yen(d.amount_due)}</td>
                  <td>${badge(d.display_status)}</td>
                </tr>`,
              )}</tbody>
            </table></div>`
          : html`<p class="muted card-pad">まだ作成されていません</p>`}
      </section>
      <div class="stack">
        <section class="card card-pad">
          <h2 class="card-title">今後の予定</h2>
          ${t.upcoming.length
            ? html`<ul class="upcoming">${t.upcoming.map((u) => html`<li><span class="nowrap">${slashDate(u.date)}</span><span class="muted small">${u.title}</span></li>`)}</ul>`
            : html`<p class="muted small">${t.active ? '終了月までの予定はありません' : '停止中のため作成されません'}</p>`}
        </section>
        <section class="card card-pad">
          <h2 class="card-title">明細</h2>
          <ul class="upcoming">${t.lines.map((l) => html`<li><span>${l.name}</span><span class="muted small">${l.quantity}${l.unit} × ${yen(l.unit_price)}</span></li>`)}</ul>
        </section>
      </div>
    </div>
  </div>`);

  ctx.el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-toggle]')) {
      const to = !t.active;
      const ok = await confirmDialog(
        to
          ? { title: `「${t.name}」を再開しますか？`, message: '停止していた間の分は作成せず、今日以降の作成日から再開します。', ok: '再開する' }
          : { title: `「${t.name}」を停止しますか？`, message: '再開するまで請求書は作成されません。作成済みの請求書はそのまま残ります。', ok: '停止する' },
      );
      if (!ok) return;
      try {
        const r = await api(`/api/recurring/${id}/active`, { method: 'POST', body: { active: to } });
        toast(to ? (r.created ? `再開しました。請求書を ${r.created} 件作成しました` : '再開しました') : '停止しました');
        reloadView();
      } catch (err) {
        errorToast(err);
      }
      return;
    }
    if (e.target.closest('[data-del]')) {
      if (!(await confirmDialog({ title: `「${t.name}」を削除しますか？`, message: '今後は作成されなくなります。作成済みの請求書は残ります。この操作は取り消せません。', ok: '削除する', danger: true }))) return;
      try {
        await api(`/api/recurring/${id}`, { method: 'DELETE' });
        toast('削除しました');
        location.hash = '#/recurring';
      } catch (err) {
        errorToast(err);
      }
      return;
    }
    const tr = e.target.closest('tr[data-href]');
    if (tr && !e.target.closest('a')) location.hash = tr.dataset.href;
  });
}

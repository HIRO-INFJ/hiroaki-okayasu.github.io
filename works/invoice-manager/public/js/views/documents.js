import {
  html, raw, api, yen, num, slashDate, jpDate, $, $$, debounce, qs, toast, errorToast, confirmDialog, formDialog,
  badge, pager, emptyState, field, options, icon, canEdit, getSettings, download, showFieldError, state,
} from '../lib.js';
import { computeTotals, dueDateFor, addDays, today, TAX_RATES, ROUNDING, STATUS, isOverdue } from '../calc.js';
import { renderSheet, fitSheet } from './sheet.js';
import { openClientDialog } from './clients.js';
import { linesCard, mountLines, blankLine } from './lines-editor.js';
import { openMailDialog } from './mail.js';

const K = {
  invoice: {
    label: '請求書', path: 'invoices', date: '請求日', due: '支払期限', numberLabel: '請求番号',
    filters: [['', 'すべて'], ['draft', '下書き'], ['unpaid', '未入金'], ['overdue', '期限超過'], ['partial', '一部入金'], ['paid', '入金済み'], ['void', '取消']],
  },
  quote: {
    label: '見積書', path: 'quotes', date: '見積日', due: '有効期限', numberLabel: '見積番号',
    filters: [['', 'すべて'], ['draft', '下書き'], ['sent', '提出済み'], ['accepted', '受注'], ['rejected', '失注']],
  },
};

// ================= 一覧 =================

/** 一覧から変更できる状態（サーバーの規則と同じ）。空なら変更できない */
function statusChoices(d) {
  if (d.kind === 'quote') return ['draft', 'sent', 'accepted', 'rejected'];
  const paid = d.paid_amount > 0;
  return {
    draft: ['draft', 'issued', 'void'],
    issued: paid ? [] : ['issued', 'draft', 'void'],
    void: ['void', 'draft'],
  }[d.status] || [];
}
const CHOICE_LABEL = { draft: '下書き', issued: '発行済み', void: '取消', sent: '提出済み', accepted: '受注', rejected: '失注' };
const CHANGE_MESSAGE = {
  draft: '下書きに戻します。',
  issued: '発行すると「未入金」になり、入金を記録できるようになります。',
  void: '取消にすると、集計や会計ソフト用CSVに含まれなくなります。下書きに戻すことはできます。',
};

function statusCell(d, inv) {
  const choices = canEdit() ? statusChoices(d) : [];
  const extra = !inv && d.derived_id ? html` <span class="badge badge-outline">請求書作成済み</span>` : '';
  if (choices.length < 2) return html`${badge(d.display_status)}${extra}`;
  // 発行済みの請求書は「未入金・期限超過」などの表示のまま選べるようにする
  const label = (s) => (s === d.status ? STATUS[d.display_status]?.label || CHOICE_LABEL[s] : CHOICE_LABEL[s]);
  const tone = STATUS[d.display_status]?.tone || 'gray';
  return html`<select class="status-select tone-${tone}" data-change-status="${d.id}" data-current="${d.status}" aria-label="${d.number}の状態">
      ${choices.map((s) => html`<option value="${s}" ${s === d.status ? raw('selected') : ''}>${label(s)}</option>`)}
    </select>${extra}`;
}

export function documentListView(kind) {
  const k = K[kind];
  return async (ctx) => {
    ctx.title(`${k.label}一覧`);
    const f = {
      q: ctx.query.get('q') || '',
      status: ctx.query.get('status') || '',
      client_id: ctx.query.get('client_id') || '',
      from: ctx.query.get('from') || '',
      to: ctx.query.get('to') || '',
      sort: ctx.query.get('sort') || 'issue_date_desc',
      page: Number(ctx.query.get('page')) || 1,
    };
    const clients = await api('/api/clients?per=1000');
    if (!ctx.alive()) return;

    ctx.el.innerHTML = String(html`<div class="page">
      <header class="page-head">
        <h1>${k.label}</h1>
        <div class="page-actions">
          <button class="btn" data-csv>${icon('download')}CSV</button>
          ${canEdit() ? html`<a class="btn btn-primary" href="#/${k.path}/new">${icon('plus')}${k.label}を作成</a>` : ''}
        </div>
      </header>
      <div class="chips" role="tablist">
        ${k.filters.map(([v, l]) => html`<button class="chip${f.status === v ? ' active' : ''}" data-status="${v}" role="tab">${l}</button>`)}
      </div>
      <div class="filters">
        <label class="search">${icon('search')}<input type="search" name="q" value="${f.q}" placeholder="番号・件名・取引先で検索" aria-label="検索" /></label>
        <select name="client_id" aria-label="取引先">
          <option value="">取引先：すべて</option>
          ${options(clients.rows.map((c) => [c.id, c.name]), f.client_id)}
        </select>
        <div class="range">
          <input type="date" name="from" value="${f.from}" aria-label="${k.date}（から）" />
          <span>〜</span>
          <input type="date" name="to" value="${f.to}" aria-label="${k.date}（まで）" />
        </div>
        <select name="period" aria-label="期間">
          <option value="">期間を選択</option>
          <option value="this_month">今月</option>
          <option value="last_month">先月</option>
          <option value="this_year">今年</option>
          <option value="clear">期間指定を解除</option>
        </select>
      </div>
      <div class="card table-card"><div class="table-wrap" data-table></div></div>
    </div>`);

    const tableEl = $('[data-table]', ctx.el);

    const load = async () => {
      history.replaceState(null, '', `#/${k.path}${qs({ ...f, page: f.page > 1 ? f.page : '', sort: f.sort === 'issue_date_desc' ? '' : f.sort })}`);
      tableEl.classList.add('dim');
      try {
        const data = await api(`/api/documents${qs({ kind, ...f })}`);
        if (!ctx.alive()) return;
        renderTable(data);
      } catch (e) {
        errorToast(e);
      } finally {
        tableEl.classList.remove('dim');
      }
    };

    const sortTh = (key, label, cls = '') => {
      const [cur, dir] = f.sort.split(/_(?=asc$|desc$)/);
      const active = cur === key;
      const next = active && dir === 'desc' ? 'asc' : 'desc';
      return html`<th class="${cls}"><button class="sort${active ? ' active' : ''}" data-sort="${key}_${next}">${label}${active ? (dir === 'desc' ? ' ↓' : ' ↑') : ''}</button></th>`;
    };

    function renderTable(data) {
      if (!data.rows.length) {
        const filtered = f.q || f.status || f.client_id || f.from || f.to;
        tableEl.innerHTML = String(
          emptyState(
            filtered ? '条件に合う書類はありません' : `まだ${k.label}がありません`,
            filtered ? '検索条件を変更してください' : '右上のボタンから作成できます',
            !filtered && canEdit() ? html`<a class="btn btn-primary" href="#/${k.path}/new">${icon('plus')}${k.label}を作成</a>` : '',
          ),
        );
        return;
      }
      const inv = kind === 'invoice';
      tableEl.innerHTML = String(html`<table class="table table-click">
        <thead><tr>
          ${sortTh('number', k.numberLabel)}
          ${sortTh('client', '取引先')}
          <th>件名</th>
          ${sortTh('issue_date', k.date)}
          ${sortTh('due_date', k.due)}
          ${sortTh('total', '合計（税込）', 'num')}
          ${inv ? html`<th class="num">残高</th>` : ''}
          <th>状態</th>
        </tr></thead>
        <tbody>
          ${data.rows.map(
            (d) => html`<tr data-href="#/${k.path}/${d.id}">
              <td class="mono"><a href="#/${k.path}/${d.id}">${d.number}</a></td>
              <td class="ellipsis">${d.client_name}</td>
              <td class="ellipsis muted">${d.title}</td>
              <td class="nowrap">${slashDate(d.issue_date)}</td>
              <td class="nowrap ${isOverdue(d.display_status) ? 'text-danger' : ''}">${slashDate(d.due_date)}</td>
              <td class="num">${yen(d.total)}</td>
              ${inv ? html`<td class="num ${isOverdue(d.display_status) ? 'text-danger strong' : ''}">${d.status === 'issued' ? yen(d.amount_due - d.paid_amount) : html`<span class="muted">—</span>`}</td>` : ''}
              <td class="nowrap" data-status-cell>${statusCell({ ...d, kind }, inv)}</td>
            </tr>`,
          )}
        </tbody>
        <tfoot><tr>
          <td colspan="5" class="muted">表示条件での合計（取消を除く）</td>
          <td class="num strong">${yen(data.sums.total)}</td>
          ${inv ? html`<td class="num strong">${yen(data.sums.balance)}</td>` : ''}
          <td></td>
        </tr></tfoot>
      </table>
      ${pager(data)}`);
    }

    // 操作
    ctx.el.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-status]');
      if (chip) {
        f.status = chip.dataset.status;
        f.page = 1;
        $$('.chip', ctx.el).forEach((c) => c.classList.toggle('active', c === chip));
        return load();
      }
      const s = e.target.closest('[data-sort]');
      if (s) {
        f.sort = s.dataset.sort;
        return load();
      }
      const p = e.target.closest('[data-page]');
      if (p) {
        f.page = Number(p.dataset.page);
        load();
        return window.scrollTo({ top: 0 });
      }
      if (e.target.closest('[data-csv]')) {
        return download(`/api/export/documents.csv${qs({ kind, client_id: f.client_id, from: f.from, to: f.to })}`);
      }
      const tr = e.target.closest('tr[data-href]');
      if (tr && !e.target.closest('a, [data-status-cell]')) location.hash = tr.dataset.href;
    });
    // 状態の変更（確認はアカウント設定でオン・オフ）
    ctx.el.addEventListener('change', async (e) => {
      const sel = e.target.closest('[data-change-status]');
      if (!sel) return;
      const to = sel.value;
      const from = sel.dataset.current;
      const row = sel.closest('tr');
      const number = $('td.mono', row)?.textContent.trim() || '';
      if (state.user.prefs?.confirm_status !== false) {
        const ok = await confirmDialog({
          title: `${number} の状態を「${CHOICE_LABEL[to]}」に変更しますか？`,
          message: `${CHOICE_LABEL[from]} → ${CHOICE_LABEL[to]}。${CHANGE_MESSAGE[to] || ''}`,
          ok: '変更する',
          danger: to === 'void',
        });
        if (!ok) {
          sel.value = from;
          return;
        }
      }
      sel.disabled = true;
      try {
        await api(`/api/documents/${sel.dataset.changeStatus}/status`, { method: 'POST', body: { status: to } });
        toast(`${number} を「${CHOICE_LABEL[to]}」に変更しました`);
        await load();
      } catch (err) {
        sel.value = from;
        sel.disabled = false;
        errorToast(err);
      }
    });
    const onSearch = debounce(() => load(), 250);
    $('[name=q]', ctx.el).addEventListener('input', (e) => {
      f.q = e.target.value;
      f.page = 1;
      onSearch();
    });
    for (const name of ['client_id', 'from', 'to']) {
      $(`[name=${name}]`, ctx.el).addEventListener('change', (e) => {
        f[name] = e.target.value;
        f.page = 1;
        load();
      });
    }
    $('[name=period]', ctx.el).addEventListener('change', (e) => {
      const now = new Date();
      const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const set = {
        this_month: [new Date(now.getFullYear(), now.getMonth(), 1), new Date(now.getFullYear(), now.getMonth() + 1, 0)],
        last_month: [new Date(now.getFullYear(), now.getMonth() - 1, 1), new Date(now.getFullYear(), now.getMonth(), 0)],
        this_year: [new Date(now.getFullYear(), 0, 1), new Date(now.getFullYear(), 11, 31)],
      }[e.target.value];
      f.from = set ? iso(set[0]) : '';
      f.to = set ? iso(set[1]) : '';
      $('[name=from]', ctx.el).value = f.from;
      $('[name=to]', ctx.el).value = f.to;
      e.target.value = '';
      f.page = 1;
      load();
    });
    await load();
  };
}

// ================= 作成・編集 =================

export function documentEditView(kind) {
  const k = K[kind];
  const inv = kind === 'invoice';
  return async (ctx) => {
    const id = ctx.params.id ? Number(ctx.params.id) : null;
    if (!canEdit()) {
      toast('閲覧のみの権限では作成・編集できません', 'error');
      location.replace(id ? `#/${k.path}/${id}` : `#/${k.path}`);
      return;
    }
    const [settings, clientsRes, items, existing] = await Promise.all([
      getSettings(),
      api('/api/clients?per=1000'),
      api('/api/items?stats=1'), // よく使う品目を候補の上に出すため
      id ? api(`/api/documents/${id}`) : null,
    ]);
    if (!ctx.alive()) return;
    if (existing && existing.kind !== kind) return location.replace(`#/${K[existing.kind].path}/${id}/edit`);
    let clients = clientsRes.rows;
    // 「利用停止」にした取引先の書類を編集するときも、選択肢に残す
    if (existing && !clients.some((c) => c.id === existing.client_id)) {
      clients = [...clients, { id: existing.client_id, name: existing.client_name, payment_terms: '' }];
    }

    const issue = today();
    const doc = existing
      ? {
          client_id: existing.client_id, number: existing.number, title: existing.title, issue_date: existing.issue_date,
          due_date: existing.due_date || '', notes: existing.notes, withholding_enabled: !!existing.withholding_enabled,
          tax_rounding: existing.tax_rounding,
          lines: existing.lines.map((l) => ({ name: l.name, quantity: l.quantity, unit: l.unit, unit_price: l.unit_price, tax_rate: l.tax_rate })),
        }
      : {
          client_id: ctx.query.get('client') || '', number: '', title: '', issue_date: issue,
          due_date: inv ? dueDateFor(issue, settings.default_due_rule) : addDays(issue, settings.quote_valid_days),
          notes: inv ? settings.invoice_notes : settings.quote_notes, withholding_enabled: false, tax_rounding: settings.tax_rounding,
          lines: [blankLine(settings.default_tax_rate)],
        };
    let dueTouched = !!existing;
    let dirty = false;
    let saving = false;

    const ruleFor = (clientId) => clients.find((c) => String(c.id) === String(clientId))?.payment_terms || settings.default_due_rule;
    const recomputeDue = () => {
      if (dueTouched || !doc.issue_date) return;
      doc.due_date = inv ? dueDateFor(doc.issue_date, ruleFor(doc.client_id)) : addDays(doc.issue_date, settings.quote_valid_days);
      $('[name=due_date]', ctx.el).value = doc.due_date;
    };
    if (!existing && doc.client_id) doc.due_date = inv ? dueDateFor(issue, ruleFor(doc.client_id)) : doc.due_date;

    ctx.title(existing ? `${existing.number} を編集` : `${k.label}を作成`);
    ctx.guard = (silent) => !dirty || (!silent && confirm('保存していない変更があります。このページを離れますか？'));

    const placeholder = existing ? '' : (await api(`/api/documents/next-number${qs({ kind, issue_date: doc.issue_date })}`)).number;
    if (!ctx.alive()) return;
    const issuedEdit = existing && existing.status !== 'draft';

    const clientOptions = () =>
      html`<option value="">取引先を選択</option>
        ${options(clients.map((c) => [c.id, c.name]), doc.client_id)}
        <option value="__new">＋ 新しい取引先を登録…</option>`;

    ctx.el.innerHTML = String(html`<div class="page page-wide">
      <header class="page-head">
        <div>
          <a class="back" href="${existing ? `#/${k.path}/${id}` : `#/${k.path}`}">${icon('back')}${existing ? existing.number : `${k.label}一覧`}</a>
          <h1>${existing ? `${k.label}を編集` : `${k.label}を作成`}</h1>
        </div>
      </header>
      ${issuedEdit ? html`<div class="notice notice-warn">この${k.label}は発行済みです。変更すると、取引先に送付した内容と異なります。変更内容は操作履歴に記録されます。</div>` : ''}
      <form class="editor" novalidate>
        <section class="card card-pad">
          <div class="grid grid-4">
            ${field('取引先', html`<select name="client_id" required>${clientOptions()}</select>`, { span: 2, required: true })}
            ${field(k.numberLabel, html`<input name="number" value="${doc.number}" placeholder="${placeholder}" class="mono" />`, { hint: existing ? '' : '空欄の場合は自動で採番' })}
            ${inv
              ? field('源泉徴収', html`<label class="check"><input type="checkbox" name="withholding_enabled" ${doc.withholding_enabled ? raw('checked') : ''} /> 源泉徴収税を差し引く</label>`, { hint: '個人への報酬の場合など' })
              : html`<div></div>`}
            ${field('件名', html`<input name="title" value="${doc.title}" placeholder="例：12月分 Webサイト保守" />`, { span: 2 })}
            ${field(k.date, html`<input type="date" name="issue_date" value="${doc.issue_date}" required />`, { required: true })}
            ${field(k.due, html`<input type="date" name="due_date" value="${doc.due_date}" />`, { hint: inv ? '取引先の支払条件から自動入力' : '' })}
          </div>
        </section>

        ${linesCard(items)}

        <div class="editor-bottom">
          <section class="card card-pad">
            ${field('備考', html`<textarea name="notes" rows="5" placeholder="例：恐れ入りますが、振込手数料はご負担ください。">${doc.notes}</textarea>`)}
            <details class="more">
              <summary>計算の設定</summary>
              ${field('消費税の端数', html`<select name="tax_rounding">${options(Object.entries(ROUNDING), doc.tax_rounding)}</select>`, { hint: '税率ごとの合計に対して1回だけ端数処理します（インボイス制度に準拠）' })}
            </details>
          </section>
          <section class="card card-pad totals" data-totals></section>
        </div>

        <div class="savebar">
          <span class="muted small" data-dirty></span>
          <a class="btn" href="${existing ? `#/${k.path}/${id}` : `#/${k.path}`}">キャンセル</a>
          ${inv && (!existing || existing.status === 'draft')
            ? html`<button type="submit" class="btn" data-save="draft">下書き保存</button>
                <button type="submit" class="btn btn-primary" data-save="issued">保存して発行</button>`
            : html`<button type="submit" class="btn btn-primary" data-save="">保存</button>`}
        </div>
      </form>
    </div>`);

    const form = $('form', ctx.el);
    const totalsEl = $('[data-totals]', ctx.el);

    const markDirty = () => {
      dirty = true;
      $('[data-dirty]', ctx.el).textContent = '未保存の変更があります';
    };

    const lines = mountLines({
      root: ctx.el,
      state: doc,
      items,
      defaultRate: settings.default_tax_rate,
      totalsEl,
      withholdingAllowed: inv,
      onChange: markDirty,
    });

    // 上の項目
    form.addEventListener('input', (e) => {
      const n = e.target.name;
      if (!n || e.target.closest('[data-lines]')) return;
      if (n === 'withholding_enabled') doc[n] = e.target.checked;
      else if (n !== 'client_id') doc[n] = e.target.value;
      if (n === 'due_date') dueTouched = true;
      if (n === 'issue_date') recomputeDue();
      markDirty();
      if (n === 'withholding_enabled' || n === 'tax_rounding') lines.renderTotals();
    });
    const clientSel = $('[name=client_id]', ctx.el);
    clientSel.addEventListener('change', async () => {
      if (clientSel.value === '__new') {
        const created = await openClientDialog();
        if (created) {
          clients = [...clients, created].sort((a, b) => (a.kana || a.name).localeCompare(b.kana || b.name, 'ja'));
          doc.client_id = created.id;
        }
        clientSel.innerHTML = String(clientOptions());
        clientSel.value = String(doc.client_id || '');
      } else {
        doc.client_id = clientSel.value;
      }
      markDirty();
      recomputeDue();
    });

    async function save(statusAfter) {
      if (saving) return;
      saving = true;
      const body = {
        ...doc,
        kind,
        status: statusAfter,
        lines: lines.payload(),
      };
      if (statusAfter === 'issued') {
        const ok = await confirmDialog({ title: 'この内容で発行しますか？', message: '発行すると「未入金」になり、入金を記録できるようになります。', ok: '発行する' });
        if (!ok) {
          saving = false;
          return;
        }
      }
      $$('[data-save]', ctx.el).forEach((b) => (b.disabled = true));
      try {
        const saved = existing
          ? await api(`/api/documents/${id}`, { method: 'PUT', body })
          : await api('/api/documents', { method: 'POST', body });
        dirty = false;
        toast(statusAfter === 'issued' ? `${saved.number} を発行しました` : `${saved.number} を保存しました`);
        location.hash = `#/${k.path}/${saved.id}`;
      } catch (e) {
        errorToast(e);
        showFieldError(form, e);
      } finally {
        saving = false;
        $$('[data-save]', ctx.el).forEach((b) => (b.disabled = false));
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      save(e.submitter?.dataset.save || (inv && (!existing || existing.status === 'draft') ? 'draft' : ''));
    });
    // ⌘S / Ctrl+S で保存
    const onKey = (e) => {
      if (!ctx.alive()) return document.removeEventListener('keydown', onKey);
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        save(inv && (!existing || existing.status === 'draft') ? 'draft' : '');
      }
    };
    document.addEventListener('keydown', onKey);

    if (!doc.client_id) clientSel.focus();
  };
}

// ================= 詳細 =================
const METHODS = ['銀行振込', '現金', 'クレジットカード', '口座振替', '相殺', 'その他'];

export function documentDetailView(kind) {
  const k = K[kind];
  return async (ctx) => {
    const id = Number(ctx.params.id);
    let d = await api(`/api/documents/${id}`);
    if (!ctx.alive()) return;
    if (d.kind !== kind) return location.replace(`#/${K[d.kind].path}/${id}`);

    const act = async (fn, msg) => {
      try {
        const res = await fn();
        if (msg) toast(msg);
        return res;
      } catch (e) {
        errorToast(e);
        return null;
      }
    };

    function render() {
      ctx.title(`${d.number} ${d.client_name}`);
      const inv = kind === 'invoice';
      const edit = canEdit();
      const balance = d.amount_due - d.paid_amount;
      const hasPay = d.payments.length > 0;

      const primary = [];
      const more = [];
      if (edit) {
        if (inv && d.status === 'draft') primary.push(html`<button class="btn btn-primary" data-act="issue">発行する</button>`);
        if (inv && d.status === 'issued') primary.push(html`<button class="btn btn-primary" data-act="pay">${icon('plus')}入金を記録</button>`);
        if (!inv && d.derived.length === 0) primary.push(html`<button class="btn btn-primary" data-act="convert">請求書を作成</button>`);
        if (d.status !== 'void') primary.push(html`<a class="btn" href="#/${k.path}/${d.id}/edit">${icon('edit')}編集</a>`);
      }
      primary.push(html`<button class="btn" data-act="print">${icon('print')}印刷・PDF</button>`);
      if (d.status !== 'draft' && d.status !== 'void') {
        more.push(html`<button data-act="mail">${icon('mail')}メールで送付</button>`);
        if (isOverdue(d.display_status)) more.push(html`<button data-act="remind">${icon('mail')}支払いの確認メール</button>`);
      }
      if (edit) {
        more.push(html`<button data-act="duplicate">${icon('copy')}複製</button>`);
        if (inv && !d.recurring) more.push(html`<button data-act="recurring">${icon('repeat')}定期請求に登録</button>`);
        if (inv && d.status === 'issued' && !hasPay) more.push(html`<button data-act="status" data-to="draft">下書きに戻す</button>`);
        if (inv && d.status === 'void') more.push(html`<button data-act="status" data-to="draft">下書きに戻す</button>`);
        if (inv && ['draft', 'issued'].includes(d.status) && !hasPay) more.push(html`<button data-act="status" data-to="void" class="danger">取消</button>`);
        if (!inv) {
          for (const [s, l] of [['draft', '下書き'], ['sent', '提出済み'], ['accepted', '受注'], ['rejected', '失注']]) {
            if (s !== d.status) more.push(html`<button data-act="status" data-to="${s}">状態を「${l}」に変更</button>`);
          }
        }
        if (d.status === 'draft' || !inv) more.push(html`<button data-act="delete" class="danger">削除</button>`);
      }

      ctx.el.innerHTML = String(html`<div class="page page-wide">
        <header class="page-head no-print">
          <div>
            <a class="back" href="#/${k.path}">${icon('back')}${k.label}一覧</a>
            <h1 class="mono-title">${d.number} ${badge(d.display_status)}</h1>
            <p class="muted">${d.client_name}${d.title ? ` ／ ${d.title}` : ''}</p>
          </div>
          <div class="page-actions">
            ${primary}
            ${more.length
              ? html`<details class="menu">
                  <summary class="btn" aria-label="その他の操作">その他 ▾</summary>
                  <div class="menu-list">${more}</div>
                </details>`
              : ''}
          </div>
        </header>
        <div class="detail">
          <div class="paper">${renderSheet(d)}</div>
          <aside class="detail-side no-print">
            ${inv
              ? html`<section class="card card-pad">
                  <h2 class="card-title">入金状況</h2>
                  <dl class="kv">
                    <div><dt>請求額</dt><dd>${yen(d.amount_due)}</dd></div>
                    <div><dt>入金済み</dt><dd>${yen(d.paid_amount)}</dd></div>
                    <div class="strong"><dt>残高</dt><dd class="${balance > 0 && isOverdue(d.display_status) ? 'text-danger' : ''}">${d.status === 'void' ? '—' : yen(Math.max(0, balance))}</dd></div>
                    ${balance < 0 ? html`<div><dt>過入金</dt><dd class="text-danger">${yen(-balance)}</dd></div>` : ''}
                  </dl>
                  ${d.amount_due > 0 && d.status !== 'void'
                    ? html`<div class="progress" role="img" aria-label="入金 ${Math.min(100, Math.round((d.paid_amount / d.amount_due) * 100))}%"><span style="width:${Math.min(100, (d.paid_amount / d.amount_due) * 100)}%"></span></div>`
                    : ''}
                  <h3 class="sub-title">入金履歴</h3>
                  ${d.payments.length
                    ? html`<ul class="pay-list">
                        ${d.payments.map(
                          (p) => html`<li>
                            <div><strong>${yen(p.amount)}</strong> <span class="muted small">${slashDate(p.paid_on)} ・ ${p.method}</span>
                              ${p.note ? html`<div class="muted small">${p.note}</div>` : ''}</div>
                            ${edit ? html`<button class="icon-btn danger" data-act="delpay" data-pid="${p.id}" title="この入金記録を削除">${icon('x')}</button>` : ''}
                          </li>`,
                        )}
                      </ul>`
                    : html`<p class="muted small">${d.status === 'draft' ? '発行後に入金を記録できます' : 'まだ入金はありません'}</p>`}
                </section>`
              : ''}
            <section class="card card-pad">
              <h2 class="card-title">情報</h2>
              <dl class="kv kv-small">
                <div><dt>取引先</dt><dd><a href="#/clients/${d.client_id}">${d.client_name}</a></dd></div>
                <div><dt>${k.date}</dt><dd>${jpDate(d.issue_date)}</dd></div>
                <div><dt>${k.due}</dt><dd>${d.due_date ? jpDate(d.due_date) : '—'}</dd></div>
                ${d.recurring ? html`<div><dt>定期請求</dt><dd><a href="#/recurring/${d.recurring.id}">${d.recurring.name}</a></dd></div>` : ''}
                ${d.source ? html`<div><dt>元の見積書</dt><dd><a href="#/quotes/${d.source.id}">${d.source.number}</a></dd></div>` : ''}
                ${d.derived.map((x) => html`<div><dt>${x.kind === 'invoice' ? '作成した請求書' : '作成した書類'}</dt><dd><a href="#/${K[x.kind].path}/${x.id}">${x.number}</a></dd></div>`)}
                <div><dt>作成</dt><dd>${d.created_by_name || '—'}<br /><span class="muted">${d.created_at}</span></dd></div>
                <div><dt>最終更新</dt><dd>${d.updated_by_name || '—'}<br /><span class="muted">${d.updated_at}</span></dd></div>
              </dl>
            </section>
          </aside>
        </div>
      </div>`);
      fitSheet($('.paper', ctx.el), ctx.alive);
    }

    async function recordPayment() {
      const balance = Math.max(0, d.amount_due - d.paid_amount);
      const res = await formDialog({
        title: `入金を記録（${d.number}）`,
        body: html`<div class="grid grid-2">
          ${field('入金日', html`<input type="date" name="paid_on" value="${today()}" required />`, { required: true })}
          ${field('金額', html`<input name="amount" value="${balance}" inputmode="numeric" class="num" required />`, { required: true, hint: `残高 ${yen(balance)}` })}
          ${field('方法', html`<select name="method">${options(METHODS.map((m) => [m, m]), '銀行振込')}</select>`)}
          ${field('メモ', html`<input name="note" placeholder="例：振込手数料 440円 差引" />`)}
        </div>
        <p class="muted small">振込手数料が差し引かれて入金された場合は、実際の入金額を記録し、差額を「相殺」として別に記録すると残高が0になります。</p>`,
        submit: '記録する',
        onSubmit: (v) => api(`/api/documents/${d.id}/payments`, { method: 'POST', body: v }),
      });
      if (res) {
        d = res;
        toast(d.status === 'paid' ? '入金済みになりました' : '入金を記録しました');
        render();
      }
    }

    ctx.el.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      b.closest('details')?.removeAttribute('open');
      const a = b.dataset.act;
      if (a === 'print') {
        const t = document.title;
        document.title = `${d.number}_${d.client_name}`; // PDFのファイル名になる
        window.print();
        document.title = t;
      } else if (a === 'issue') {
        if (await confirmDialog({ title: `${d.number} を発行しますか？`, message: '発行すると「未入金」になり、入金を記録できるようになります。', ok: '発行する' })) {
          const r = await act(() => api(`/api/documents/${d.id}/status`, { method: 'POST', body: { status: 'issued' } }), '発行しました');
          if (r) (d = r), render();
        }
      } else if (a === 'pay') {
        recordPayment();
      } else if (a === 'delpay') {
        if (await confirmDialog({ title: 'この入金記録を削除しますか？', ok: '削除する', danger: true })) {
          const r = await act(() => api(`/api/payments/${b.dataset.pid}`, { method: 'DELETE' }), '入金記録を削除しました');
          if (r) (d = r), render();
        }
      } else if (a === 'status') {
        const to = b.dataset.to;
        if (to === 'void' && !(await confirmDialog({ title: `${d.number} を取消にしますか？`, message: '番号は欠番にならず、「取消」と表示されます。後から下書きに戻すこともできます。', ok: '取消にする', danger: true }))) return;
        const r = await act(() => api(`/api/documents/${d.id}/status`, { method: 'POST', body: { status: to } }), '状態を変更しました');
        if (r) (d = r), render();
      } else if (a === 'duplicate') {
        const r = await act(() => api(`/api/documents/${d.id}/duplicate`, { method: 'POST' }), '複製しました。内容を確認してください');
        if (r) location.hash = `#/${k.path}/${r.id}/edit`;
      } else if (a === 'mail' || a === 'remind') {
        openMailDialog(d, a === 'mail' ? 'send' : 'remind');
      } else if (a === 'recurring') {
        location.hash = `#/recurring/new?from=${d.id}`;
      } else if (a === 'convert') {
        const r = await act(() => api(`/api/documents/${d.id}/convert`, { method: 'POST' }), '見積書から請求書（下書き）を作成しました');
        if (r) location.hash = `#/invoices/${r.id}/edit`;
      } else if (a === 'delete') {
        if (await confirmDialog({ title: `${d.number} を削除しますか？`, message: 'この操作は取り消せません。', ok: '削除する', danger: true })) {
          const r = await act(() => api(`/api/documents/${d.id}`, { method: 'DELETE' }), '削除しました');
          if (r) location.hash = `#/${k.path}`;
        }
      }
    });

    render();
    if (ctx.query.get('pay') === '1' && d.status === 'issued' && canEdit()) recordPayment();
  };
}

export { K as DOC_KINDS };

import {
  html, raw, api, state, $, toast, errorToast, formDialog, formValues, showFieldError, field, options, icon,
  isAdmin, getSettings, pager, download, reloadView,
} from '../lib.js';
import { ROUNDING, DUE_RULES, TAX_RATES } from '../calc.js';

const ROLE = { admin: '管理者', staff: 'スタッフ', viewer: '閲覧のみ' };
const ROLE_HINT = { admin: 'すべての操作、設定とユーザーの管理', staff: '書類・取引先・入金の作成と変更', viewer: '閲覧のみ（変更不可）' };

export async function settingsView(ctx) {
  const tabs = [
    ['company', '自社情報・書類'],
    ['account', 'アカウント'],
    ...(isAdmin() ? [['accounting', '会計連携'], ['users', 'ユーザー'], ['audit', '操作履歴'], ['backup', 'バックアップ']] : []),
  ];
  const tab = tabs.some(([k]) => k === ctx.params.tab) ? ctx.params.tab : 'company';
  ctx.title('設定');
  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head"><h1>設定</h1></header>
    <nav class="tabs">${tabs.map(([k, l]) => html`<a href="#/settings/${k}" class="tab${k === tab ? ' active' : ''}">${l}</a>`)}</nav>
    <div data-body></div>
  </div>`);
  const body = $('[data-body]', ctx.el);
  await { company, account, accounting, users, audit, backup }[tab](ctx, body);
}

function bindSave(form, fn) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('[type=submit]', form);
    btn.disabled = true;
    try {
      await fn(formValues(form));
    } catch (err) {
      errorToast(err);
      showFieldError(form, err);
    } finally {
      btn.disabled = false;
    }
  });
}

async function company(ctx, el) {
  const s = await getSettings(true);
  if (!ctx.alive()) return;
  const ro = !isAdmin();
  el.innerHTML = String(html`<form class="stack" novalidate>
    ${ro ? html`<div class="notice">この設定は管理者のみ変更できます。</div>` : ''}
    <fieldset class="card card-pad" ${ro ? raw('disabled') : ''}>
      <h2 class="card-title">自社情報 <span class="muted small">請求書・見積書に記載されます</span></h2>
      <div class="grid grid-2">
        ${field('会社名・屋号', html`<input name="company_name" value="${s.company_name}" />`)}
        ${field('代表者・担当者', html`<input name="representative" value="${s.representative}" placeholder="代表取締役 〇〇" />`)}
        ${field('適格請求書の登録番号', html`<input name="registration_number" value="${s.registration_number}" placeholder="T1234567890123" class="mono" />`, { hint: '適格請求書発行事業者の登録番号（T＋13桁）。未登録の場合は空欄' })}
        ${field('メールアドレス', html`<input name="email" type="email" value="${s.email}" />`)}
        ${field('郵便番号', html`<input name="postal_code" value="${s.postal_code}" />`)}
        ${field('電話番号', html`<input name="phone" value="${s.phone}" />`)}
        ${field('住所', html`<input name="address" value="${s.address}" />`, { span: 2 })}
        ${field('振込先', html`<textarea name="bank_info" rows="3" placeholder="〇〇銀行 〇〇支店 普通 1234567&#10;口座名義 カ）〇〇">${s.bank_info}</textarea>`, { span: 2, hint: '請求書の下部に記載されます' })}
      </div>
    </fieldset>
    <fieldset class="card card-pad" ${ro ? raw('disabled') : ''}>
      <h2 class="card-title">書類の設定</h2>
      <div class="grid grid-2">
        ${field('請求書番号の接頭辞', html`<input name="invoice_prefix" value="${s.invoice_prefix}" class="mono" />`, { hint: `例：${s.invoice_prefix}-2026-0001` })}
        ${field('見積書番号の接頭辞', html`<input name="quote_prefix" value="${s.quote_prefix}" class="mono" />`, { hint: `例：${s.quote_prefix}-2026-0001` })}
        ${field('支払期限（標準）', html`<select name="default_due_rule">${options(Object.entries(DUE_RULES), s.default_due_rule)}</select>`, { hint: '取引先ごとに変更できます' })}
        ${field('見積の有効日数', html`<input name="quote_valid_days" value="${s.quote_valid_days}" inputmode="numeric" class="num" />`)}
        ${field('消費税の端数', html`<select name="tax_rounding">${options(Object.entries(ROUNDING), s.tax_rounding)}</select>`)}
        ${field('標準の税率', html`<select name="default_tax_rate">${options(TAX_RATES.map((t) => [t.rate, t.label]), s.default_tax_rate)}</select>`)}
        ${field('請求書の備考（初期値）', html`<textarea name="invoice_notes" rows="3">${s.invoice_notes}</textarea>`)}
        ${field('見積書の備考（初期値）', html`<textarea name="quote_notes" rows="3">${s.quote_notes}</textarea>`)}
      </div>
    </fieldset>
    ${ro ? '' : html`<div class="savebar"><button type="submit" class="btn btn-primary">保存</button></div>`}
  </form>`);
  if (ro) return;
  bindSave($('form', el), async (v) => {
    state.settings = await api('/api/settings', { method: 'PUT', body: v });
    toast('保存しました。以降に作成・保存する書類に反映されます');
  });
}

async function account(ctx, el) {
  el.innerHTML = String(html`<div class="stack">
    <form class="card card-pad" data-name novalidate>
      <h2 class="card-title">氏名</h2>
      <div class="grid grid-2">
        ${field('氏名', html`<input name="name" value="${state.user.name}" required />`)}
        ${field('メールアドレス', html`<input value="${state.user.email}" disabled />`, { hint: '変更は管理者に依頼してください' })}
      </div>
      <div class="row-end"><button type="submit" class="btn">氏名を保存</button></div>
    </form>
    <section class="card card-pad">
      <h2 class="card-title">画面の動作 <span class="muted small">このアカウントだけに適用されます</span></h2>
      <label class="check"><input type="checkbox" data-pref="confirm_status" ${state.user.prefs?.confirm_status !== false ? raw('checked') : ''} /> 一覧で状態を変更する前に確認する</label>
      <p class="muted small">オフにすると、請求書・見積書の一覧で状態を選んだ時点で変更します（発行・取消などの操作履歴は残ります）。</p>
    </section>
    <form class="card card-pad" data-pw novalidate>
      <h2 class="card-title">パスワードを変更</h2>
      <div class="grid grid-2">
        ${field('現在のパスワード', html`<input name="current" type="password" autocomplete="current-password" required />`, { span: 2 })}
        ${field('新しいパスワード', html`<input name="next" type="password" autocomplete="new-password" required />`, { hint: '8文字以上' })}
        ${field('新しいパスワード（確認）', html`<input name="next2" type="password" autocomplete="new-password" required />`)}
      </div>
      <p class="muted small">変更すると、他の端末ではログアウトされます。</p>
      <div class="row-end"><button type="submit" class="btn btn-primary">パスワードを変更</button></div>
    </form>
  </div>`);
  bindSave($('[data-name]', el), async (v) => {
    const r = await api('/api/me', { method: 'PUT', body: v });
    state.user = r.user;
    toast('保存しました');
    reloadView();
  });
  el.addEventListener('change', async (e) => {
    const box = e.target.closest('[data-pref]');
    if (!box) return;
    try {
      const r = await api('/api/me/prefs', { method: 'PUT', body: { [box.dataset.pref]: box.checked } });
      state.user = r.user;
      toast(box.checked ? '状態の変更前に確認します' : '状態の変更前の確認をオフにしました');
    } catch (err) {
      box.checked = !box.checked;
      errorToast(err);
    }
  });
  bindSave($('[data-pw]', el), async (v) => {
    if (v.next !== v.next2) throw Object.assign(new Error('確認用のパスワードが一致しません'), { field: 'next2' });
    await api('/api/me/password', { method: 'POST', body: { current: v.current, next: v.next } });
    $('[data-pw]', el).reset();
    toast('パスワードを変更しました');
  });
}

function userDialog(u = {}) {
  return formDialog({
    title: u.id ? 'ユーザーを編集' : 'ユーザーを追加',
    body: html`<div class="grid grid-2">
      ${field('氏名', html`<input name="name" value="${u.name || ''}" required />`, { required: true })}
      ${field('メールアドレス', html`<input name="email" type="email" value="${u.email || ''}" ${u.id ? raw('disabled') : raw('required')} />`, { required: !u.id })}
      ${field('権限', html`<select name="role">${options(Object.entries(ROLE).map(([k, l]) => [k, `${l}：${ROLE_HINT[k]}`]), u.role || 'staff')}</select>`, { span: 2 })}
      ${field(u.id ? 'パスワードを再設定' : '初期パスワード', html`<input name="password" type="password" autocomplete="new-password" ${u.id ? '' : raw('required')} />`, { hint: u.id ? '変更する場合のみ入力（8文字以上）' : '8文字以上。ログイン後に本人が変更してください', span: 2 })}
      ${u.id ? html`<label class="check span-2"><input type="checkbox" name="active" ${u.active ? raw('checked') : ''} /> ログインを許可する（外すと利用停止）</label>` : ''}
    </div>`,
    onSubmit: (v) => (u.id ? api(`/api/users/${u.id}`, { method: 'PUT', body: v }) : api('/api/users', { method: 'POST', body: v })),
  });
}

async function users(ctx, el) {
  const list = await api('/api/users');
  if (!ctx.alive()) return;
  el.innerHTML = String(html`<div class="card table-card">
    <div class="card-head"><h2 class="card-title">ユーザー</h2><button class="btn btn-primary btn-sm" data-new>${icon('plus')}追加</button></div>
    <div class="table-wrap"><table class="table">
      <thead><tr><th>氏名</th><th>メールアドレス</th><th>権限</th><th>最終ログイン</th><th></th></tr></thead>
      <tbody>${list.map(
        (u) => html`<tr class="${u.active ? '' : 'row-muted'}">
          <td>${u.name}${u.id === state.user.id ? html` <span class="badge badge-outline">自分</span>` : ''}${u.active ? '' : html` <span class="badge badge-muted">停止中</span>`}</td>
          <td>${u.email}</td>
          <td>${ROLE[u.role]}</td>
          <td class="muted small">${u.last_login_at || '—'}</td>
          <td class="row-actions"><button class="btn btn-sm" data-edit="${u.id}">編集</button></td>
        </tr>`,
      )}</tbody>
    </table></div>
  </div>`);
  el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-new]')) {
      if (await userDialog()) toast('追加しました'), reloadView();
    }
    const ed = e.target.closest('[data-edit]');
    if (ed) {
      if (await userDialog(list.find((u) => u.id === Number(ed.dataset.edit)))) toast('保存しました'), reloadView();
    }
  });
}

const ACTION = { create: '作成', update: '変更', delete: '削除', status: '状態', payment: '入金', login: 'ログイン', setup: '初期設定', backup: 'バックアップ', export: '出力' };

async function audit(ctx, el) {
  let page = 1;
  const load = async () => {
    const data = await api(`/api/audit?page=${page}`);
    if (!ctx.alive()) return;
    el.innerHTML = String(html`<div class="card table-card">
      <div class="card-head"><h2 class="card-title">操作履歴</h2><span class="muted small">操作者・日時・操作内容</span></div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>日時</th><th>操作者</th><th>種類</th><th>内容</th></tr></thead>
        <tbody>${data.rows.map(
          (a) => html`<tr>
            <td class="nowrap muted small">${a.created_at}</td>
            <td class="nowrap">${a.user_name || html`<span class="muted">自動</span>`}</td>
            <td><span class="badge badge-outline">${ACTION[a.action] || a.action}</span></td>
            <td class="wrap">${a.summary}</td>
          </tr>`,
        )}</tbody>
      </table></div>
      ${pager(data)}
    </div>`);
  };
  el.addEventListener('click', (e) => {
    const p = e.target.closest('[data-page]');
    if (p) (page = Number(p.dataset.page)), load().catch(errorToast);
  });
  await load();
}

// 勘定科目の初期値（事業の形態による）
const WITHHOLDING_ACCT = { individual: '事業主貸', corporate: '仮払税金' };

async function accounting(ctx, el) {
  const s = await getSettings(true);
  if (!ctx.alive()) return;
  const months = Array.from({ length: 12 }, (_, i) => [i + 1, `${i + 1}月`]);
  el.innerHTML = String(html`<form class="stack" novalidate>
    <fieldset class="card card-pad">
      <h2 class="card-title">事業と会計年度</h2>
      <div class="grid grid-2">
        ${field('事業の形態', html`<select name="business_type">${options([['individual', '個人事業主'], ['corporate', '法人']], s.business_type)}</select>`)}
        ${field('会計年度の開始月', html`<select name="fiscal_start_month">${options(months, s.fiscal_start_month)}</select>`, { hint: '個人事業主は1月（1月〜12月で確定申告）。年間レポートの集計期間になります' })}
      </div>
    </fieldset>
    <fieldset class="card card-pad">
      <h2 class="card-title">勘定科目 <span class="muted small">会計ソフト用CSVに出力する名前。会計ソフトに登録されている名前と同じにします</span></h2>
      <div class="grid grid-2">
        ${field('売上', html`<input name="acct_sales" value="${s.acct_sales}" />`, { hint: '例：売上高' })}
        ${field('売掛金', html`<input name="acct_receivable" value="${s.acct_receivable}" />`, { hint: 'マネーフォワード用の仕訳で使用します' })}
        ${field('源泉徴収税', html`<input name="acct_withholding" value="${s.acct_withholding}" />`, { hint: '個人事業主は「事業主貸」、法人は「仮払税金」が一般的です' })}
        ${field('入金先（銀行口座）', html`<input name="acct_bank" value="${s.acct_bank}" />`, { hint: 'マネーフォワード用。例：普通預金。現金の入金は「現金」になります' })}
      </div>
    </fieldset>
    <fieldset class="card card-pad">
      <h2 class="card-title">freee会計</h2>
      <div class="grid grid-2">
        ${field('入金先の口座名', html`<input name="freee_wallet" value="${s.freee_wallet}" placeholder="例：〇〇銀行" />`, { hint: 'freee に登録している口座の名前。入力すると、記録済みの入金を決済として出力できます。空欄の場合は未決済で出力します' })}
      </div>
    </fieldset>
    <div class="savebar"><button type="submit" class="btn btn-primary">保存</button></div>
  </form>`);
  const form = $('form', el);
  form.business_type.addEventListener('change', () => {
    const w = form.acct_withholding;
    if (Object.values(WITHHOLDING_ACCT).includes(w.value)) w.value = WITHHOLDING_ACCT[form.business_type.value];
    if (form.business_type.value === 'individual') form.fiscal_start_month.value = '1';
  });
  bindSave(form, async (v) => {
    state.settings = await api('/api/settings/accounting', { method: 'PUT', body: v });
    toast('保存しました');
  });
}

async function backup(ctx, el) {
  el.innerHTML = String(html`<div class="stack">
    <section class="card card-pad">
      <h2 class="card-title">データのバックアップ</h2>
      <p>すべてのデータ（請求書・見積書・入金・取引先・品目・ユーザー・設定）を1つのファイルに出力します。月に1回程度、別の場所に保管することをおすすめします。</p>
      <p class="muted small">復元する場合は、サーバーを停止してから <code>data/invoice.db</code> をこのファイルに置き換えます（詳細は README を参照）。</p>
      <button class="btn btn-primary" data-backup>${icon('download')}バックアップをダウンロード</button>
    </section>
    <section class="card card-pad" data-auto></section>
    <section class="card card-pad">
      <h2 class="card-title">CSV出力</h2>
      <p class="muted">会計ソフトや表計算ソフトへの取り込みに使用します（Excel で開けます）。</p>
      <div class="btn-row">
        <button class="btn" data-dl="/api/export/documents.csv?kind=invoice">請求書の一覧</button>
        <button class="btn" data-dl="/api/export/lines.csv?kind=invoice">請求書の明細</button>
        <button class="btn" data-dl="/api/export/documents.csv?kind=quote">見積書の一覧</button>
        <button class="btn" data-dl="/api/export/payments.csv">入金の一覧</button>
      </div>
    </section>
  </div>`);
  const auto = $('[data-auto]', el);
  async function loadAuto() {
    const b = await api('/api/backups');
    if (!ctx.alive()) return;
    auto.innerHTML = String(html`
      <div class="card-head-flat">
        <h2 class="card-title">自動バックアップ</h2>
        ${b.enabled ? html`<button class="btn btn-sm" data-backup-now>今すぐ保存</button>` : ''}
      </div>
      ${b.enabled
        ? html`<p class="muted small">サーバーの起動中、1日1回このサーバーの <code>${b.dir}</code> に保存し、${b.keep}日分を残します。Mac の故障に備えて、ときどき別の場所（外付けディスクやクラウド）にもコピーしてください。</p>
            ${b.files.length
              ? html`<div class="table-wrap"><table class="table table-compact">
                  <thead><tr><th>ファイル</th><th class="num">サイズ</th><th></th></tr></thead>
                  <tbody>${b.files.map(
                    (f) => html`<tr><td class="mono">${f.name}</td><td class="num">${(f.size / 1024 / 1024).toFixed(1)} MB</td><td class="num"><button class="btn btn-sm" data-file="${f.name}">${icon('download')}ダウンロード</button></td></tr>`,
                  )}</tbody>
                </table></div>`
              : html`<p class="muted small">まだ保存されていません</p>`}`
        : html`<p class="muted small">自動バックアップは無効です（起動時に <code>BACKUP_DIR=off</code> が指定されています）。</p>`}`);
  }
  await loadAuto();
  el.addEventListener('click', async (e) => {
    if (e.target.closest('[data-backup-now]')) {
      try {
        const r = await api('/api/backups', { method: 'POST' });
        toast(`${r.name} を保存しました`);
        await loadAuto();
      } catch (err) {
        errorToast(err);
      }
      return;
    }
    const f = e.target.closest('[data-file]');
    if (f) download(`/api/backups/${encodeURIComponent(f.dataset.file)}`);
  });
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-backup]')) download('/api/backup');
    const d = e.target.closest('[data-dl]');
    if (d) download(d.dataset.dl);
  });
}

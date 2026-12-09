// 年間レポート（確定申告・決算の準備と、会計ソフトへの取り込み）
import { html, raw, api, yen, slashDate, $, icon, options, download, isAdmin, toast } from '../lib.js';
import { fiscalYearOf, today } from '../calc.js';

const monthLabel = (m) => `${Number(m.slice(5))}月`;

export async function reportsView(ctx) {
  ctx.title('年間レポート');
  const want = ctx.query.get('year');
  const r = await api(`/api/reports/annual${want ? `?year=${encodeURIComponent(want)}` : ''}`);
  if (!ctx.alive()) return;
  const s = r.settings;
  const y = r.period.year;
  const t = r.totals;
  const thisYear = fiscalYearOf(today(), s.fiscal_start_month);
  const years = [...new Set([thisYear, ...r.years, y])].sort((a, b) => b - a);
  const yearLabel = (n) => (s.fiscal_start_month === 1 ? `${n}年` : `${n}年度`);
  const sum = (k) => r.months.reduce((a, m) => a + m[k], 0);

  ctx.el.innerHTML = String(html`<div class="page">
    <header class="page-head">
      <div>
        <h1>年間レポート</h1>
        <p class="muted">${r.period.label}（${slashDate(r.period.from)}〜${slashDate(r.period.to)}）／ 発行済みの請求書を請求日で集計</p>
      </div>
      <div class="page-actions no-print">
        <select data-year aria-label="集計する年">${options(years.map((n) => [n, yearLabel(n)]), y)}</select>
        <button class="btn" data-print>${icon('print')}印刷</button>
      </div>
    </header>

    ${r.drafts
      ? html`<a class="notice notice-warn notice-link no-print" href="#/invoices?status=draft&from=${r.period.from}&to=${r.period.to}">この期間に下書きの請求書が ${r.drafts} 件あります。下書きは集計に含まれません。発行が必要か確認してください。</a>`
      : ''}

    <div class="tiles">
      <div class="tile"><div class="tile-label">売上（税抜）</div><div class="tile-value">${yen(t.subtotal)}</div><div class="tile-sub">税込 ${yen(t.total)} ／ ${t.count}件</div></div>
      <div class="tile"><div class="tile-label">消費税</div><div class="tile-value">${yen(t.tax)}</div><div class="tile-sub">請求書に記載した消費税の合計</div></div>
      <div class="tile"><div class="tile-label">源泉徴収税</div><div class="tile-value">${yen(t.withholding)}</div><div class="tile-sub">取引先が差し引いて納付する分</div></div>
      <div class="tile"><div class="tile-label">期末の未入金（売掛金）</div><div class="tile-value">${yen(r.receivable.end)}</div><div class="tile-sub">期首 ${yen(r.receivable.start)} ／ 期間内の入金 ${yen(t.received)}</div></div>
    </div>

    <section class="card card-pad">
      <h2 class="card-title">確定申告・決算で使う数字</h2>
      <dl class="figures">
        <div><dt>売上（収入）金額</dt><dd><span><strong>${yen(t.total)}</strong>（税込）／ ${yen(t.subtotal)}（税抜）</span>
          <span class="muted small">消費税の免税事業者は税込の金額を使います。課税事業者は、会計ソフトの経理方式（税込・税抜）に合わせた金額を使います。</span></dd></div>
        <div><dt>源泉徴収税額</dt><dd><strong>${yen(t.withholding)}</strong>
          <span class="muted small">確定申告書の「源泉徴収税額」に関係する金額です。取引先から支払調書が届いた場合は、下の「取引先別」と照合してください。</span></dd></div>
        <div><dt>売掛金（期末）</dt><dd><strong>${yen(r.receivable.end)}</strong>
          <span class="muted small">${slashDate(r.period.to)} 時点で入金されていない請求額（源泉徴収税を差し引いた後の金額）。貸借対照表の「売掛金」の確認に使います。</span></dd></div>
      </dl>
      ${!s.registration_number ? html`<p class="muted small">適格請求書発行事業者の登録番号は未設定です（設定の「自社情報・書類」で入力できます）。</p>` : ''}
    </section>

    <section class="card table-card">
      <div class="card-head"><h2 class="card-title">月別</h2><button class="btn btn-sm no-print" data-dl="/api/export/annual.csv?year=${y}">${icon('download')}CSV</button></div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>月</th><th class="num">件数</th><th class="num">売上（税抜）</th><th class="num">消費税</th><th class="num">合計（税込）</th><th class="num">源泉徴収税</th><th class="num">請求額</th><th class="num">入金額</th></tr></thead>
        <tbody>${r.months.map(
          (m) => html`<tr class="${m.count ? '' : 'row-muted'}">
            <td class="nowrap">${m.month.slice(0, 4)}年${monthLabel(m.month)}</td>
            <td class="num">${m.count}</td>
            <td class="num">${yen(m.subtotal)}</td>
            <td class="num">${yen(m.tax)}</td>
            <td class="num">${yen(m.total)}</td>
            <td class="num">${m.withholding ? yen(m.withholding) : '—'}</td>
            <td class="num">${yen(m.amount_due)}</td>
            <td class="num">${yen(m.received)}</td>
          </tr>`,
        )}</tbody>
        <tfoot><tr><td><strong>合計</strong></td><td class="num">${t.count}</td><td class="num"><strong>${yen(t.subtotal)}</strong></td><td class="num">${yen(t.tax)}</td><td class="num"><strong>${yen(t.total)}</strong></td><td class="num">${yen(t.withholding)}</td><td class="num">${yen(t.amount_due)}</td><td class="num">${yen(sum('received'))}</td></tr></tfoot>
      </table></div>
    </section>

    <div class="two-col">
      <section class="card table-card">
        <div class="card-head"><h2 class="card-title">税率別</h2></div>
        ${r.tax_rates.length
          ? html`<div class="table-wrap"><table class="table">
              <thead><tr><th>税率</th><th class="num">対象額（税抜）</th><th class="num">消費税</th><th class="num">合計（税込）</th></tr></thead>
              <tbody>${r.tax_rates.map(
                (g) => html`<tr><td>${g.rate === 0 ? '対象外' : g.rate === 8 ? '8%（軽減税率）' : `${g.rate}%`}</td><td class="num">${yen(g.base)}</td><td class="num">${g.rate ? yen(g.tax) : '—'}</td><td class="num">${yen(g.base + g.tax)}</td></tr>`,
              )}</tbody>
            </table></div>
            <p class="muted small card-pad-x">消費税は請求書ごと・税率ごとに端数処理した金額の合計です。</p>`
          : html`<p class="muted card-pad">この期間の請求はありません</p>`}
      </section>
      <section class="card table-card">
        <div class="card-head"><h2 class="card-title">取引先別</h2><button class="btn btn-sm no-print" data-dl="/api/export/annual.csv?year=${y}&type=clients">${icon('download')}CSV</button></div>
        ${r.clients.length
          ? html`<div class="table-wrap"><table class="table">
              <thead><tr><th>取引先</th><th class="num">件数</th><th class="num">合計（税込）</th><th class="num">源泉徴収税</th></tr></thead>
              <tbody>${r.clients.map(
                (c) => html`<tr><td class="ellipsis"><a href="#/clients/${c.client_id}">${c.client_name}</a></td><td class="num">${c.count}</td><td class="num">${yen(c.total)}</td><td class="num">${c.withholding ? yen(c.withholding) : '—'}</td></tr>`,
              )}</tbody>
            </table></div>`
          : html`<p class="muted card-pad">この期間の請求はありません</p>`}
      </section>
    </div>

    <section class="card card-pad no-print">
      <h2 class="card-title">会計ソフトに取り込む</h2>
      <p class="muted small">${yearLabel(y)}の発行済み請求書を、会計ソフトの取り込み形式で出力します。同じファイルを2回取り込むと二重に登録されるため、取り込みは1回だけ行ってください。</p>
      <div class="export-grid">
        <div class="export-box">
          <h3>freee会計</h3>
          <p class="small">請求書1枚を1つの「取引」（収入）として登録します。税率ごとに行を分け、源泉徴収税は「${s.acct_withholding}」のマイナス行にします。</p>
          <label class="check small"><input type="checkbox" data-freee-pay ${s.freee_wallet ? '' : raw('disabled')} /> 記録済みの入金も決済として含める</label>
          ${s.freee_wallet
            ? html`<p class="muted small">入金先の口座：${s.freee_wallet}（現金の入金は「現金」）</p>`
            : html`<p class="muted small">含めない場合は「未決済」で登録され、freee の口座連携の明細と照合して消し込めます。入金も含めるには、設定の「会計連携」で口座名を入力してください。</p>`}
          <button class="btn btn-primary" data-freee>${icon('download')}freee用CSV（取引）</button>
          <p class="muted small">freee：取引 →［収入・支出形式］→ 右上の［…］→「取引データのインポート」</p>
        </div>
        <div class="export-box">
          <h3>マネーフォワード クラウド</h3>
          <p class="small">請求日に「${s.acct_receivable} / ${s.acct_sales}」、入金日に「${s.acct_bank} / ${s.acct_receivable}」の仕訳を作成します。源泉徴収税は「${s.acct_withholding} / ${s.acct_receivable}」です。</p>
          <p class="muted small">期間内に記録した入金の仕訳も含まれます。</p>
          <button class="btn btn-primary" data-dl="/api/export/mf.csv?year=${y}">${icon('download')}マネーフォワード用CSV（仕訳帳）</button>
          <p class="muted small">マネーフォワード：会計帳簿 → 仕訳帳 →［インポート］→「仕訳帳」。税区分名が一致しない場合は取り込み時に対応付けの画面が出ます。</p>
        </div>
      </div>
      <p class="muted small">勘定科目の名前・会計年度の開始月は${isAdmin() ? html`<a href="#/settings/accounting">設定の「会計連携」</a>` : '設定の「会計連携」'}で変更できます。そのほかの会計ソフトには、月別・取引先別のCSVや、設定の「バックアップ」にある請求書の一覧CSVを使用してください。</p>
    </section>
  </div>`);

  ctx.el.addEventListener('change', (e) => {
    if (e.target.matches('[data-year]')) location.hash = `#/reports?year=${e.target.value}`;
  });
  ctx.el.addEventListener('click', (e) => {
    if (e.target.closest('[data-print]')) {
      const old = document.title;
      document.title = `年間レポート_${yearLabel(y)}`;
      window.print();
      document.title = old;
      return;
    }
    if (e.target.closest('[data-freee]')) {
      const pay = $('[data-freee-pay]', ctx.el).checked;
      download(`/api/export/freee.csv?year=${y}${pay ? '&payments=1' : ''}`);
      toast('ダウンロードを開始しました');
      return;
    }
    const d = e.target.closest('[data-dl]');
    if (d) download(d.dataset.dl);
  });
}

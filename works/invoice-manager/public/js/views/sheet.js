// 請求書・見積書の「紙」の見た目。画面表示と印刷（PDF保存）の両方で使う
import { html, yen, num, jpDate } from '../lib.js';

const multiline = (s) => (s ? html`${s.split('\n').map((l, i) => html`${i ? html`<br />` : ''}${l}`)}` : '');

export function renderSheet(doc) {
  const inv = doc.kind === 'invoice';
  const c = doc.client;
  const me = doc.issuer;
  const hasReduced = doc.lines.some((l) => l.tax_rate === 8);
  const rateLabel = (r) => (r === 0 ? '対象外' : `${r}%対象`);
  const headline = inv ? (doc.withholding ? '差引ご請求金額' : 'ご請求金額') : '御見積金額';
  // 明細が少なくても表の高さをそろえ、紙らしく見せる
  const fillers = Math.max(0, 8 - doc.lines.length);

  return html`<article class="sheet ${doc.status === 'void' ? 'sheet-void' : ''}" aria-label="${inv ? '請求書' : '見積書'}">
    ${doc.status === 'void' ? html`<div class="sheet-stamp">取消</div>` : ''}
    <h1 class="sheet-title">${inv ? '請 求 書' : '御 見 積 書'}</h1>
    <div class="sheet-head">
      <div class="sheet-to">
        <div class="sheet-client">${c.name}<span class="sheet-hon">${c.honorific}</span></div>
        ${c.department || c.contact_name
          ? html`<div class="sheet-attn">${c.department} ${c.contact_name ? html`${c.contact_name} 様` : ''}</div>`
          : ''}
        ${c.postal_code || c.address ? html`<div class="sheet-small">${c.postal_code ? `〒${c.postal_code} ` : ''}${c.address}</div>` : ''}
        ${doc.title ? html`<div class="sheet-subject"><span>件名</span>${doc.title}</div>` : ''}
        <p class="sheet-lead">${inv ? '下記のとおりご請求申し上げます。' : '下記のとおりお見積り申し上げます。'}</p>
        <div class="sheet-amount">
          <span class="sheet-amount-label">${headline}</span>
          <span class="sheet-amount-value">${yen(doc.amount_due)}<small>（税込）</small></span>
        </div>
        <div class="sheet-due">
          ${inv ? 'お支払期限' : '有効期限'}：${doc.due_date ? jpDate(doc.due_date) : '—'}
        </div>
      </div>
      <div class="sheet-from">
        <table class="sheet-meta">
          <tr><th>${inv ? '請求番号' : '見積番号'}</th><td>${doc.number}</td></tr>
          <tr><th>${inv ? '請求日' : '見積日'}</th><td>${jpDate(doc.issue_date)}</td></tr>
        </table>
        <div class="sheet-issuer">
          <div class="sheet-issuer-name">${me.company_name || '（自社名を設定してください）'}</div>
          ${me.representative ? html`<div>${me.representative}</div>` : ''}
          ${me.postal_code || me.address ? html`<div>${me.postal_code ? `〒${me.postal_code}` : ''}<br />${me.address}</div>` : ''}
          ${me.phone ? html`<div>TEL ${me.phone}</div>` : ''}
          ${me.email ? html`<div>${me.email}</div>` : ''}
          ${me.registration_number ? html`<div class="sheet-reg">登録番号 ${me.registration_number}</div>` : ''}
        </div>
      </div>
    </div>

    <table class="sheet-lines">
      <thead>
        <tr><th class="c-name">品目</th><th class="c-qty">数量</th><th class="c-unit">単位</th><th class="c-price">単価</th><th class="c-amt">金額</th></tr>
      </thead>
      <tbody>
        ${doc.lines.map(
          (l) => html`<tr>
            <td class="c-name">${l.name}${l.tax_rate === 8 ? html`<span class="mark"> ※</span>` : ''}${l.tax_rate === 0 ? html`<span class="mark"> （非）</span>` : ''}</td>
            <td class="c-qty">${num(l.quantity)}</td>
            <td class="c-unit">${l.unit}</td>
            <td class="c-price">${yen(l.unit_price)}</td>
            <td class="c-amt">${yen(l.amount)}</td>
          </tr>`,
        )}
        ${Array.from({ length: fillers }, () => html`<tr class="filler"><td></td><td></td><td></td><td></td><td></td></tr>`)}
      </tbody>
    </table>

    <div class="sheet-bottom">
      <div class="sheet-notes">
        ${hasReduced ? html`<p class="sheet-small">※は軽減税率（8%）の対象です。</p>` : ''}
        ${inv && me.bank_info ? html`<div class="sheet-box"><div class="sheet-box-title">お振込先</div>${multiline(me.bank_info)}</div>` : ''}
        ${doc.notes ? html`<div class="sheet-box"><div class="sheet-box-title">備考</div>${multiline(doc.notes)}</div>` : ''}
      </div>
      <table class="sheet-totals">
        <tr><th>小計（税抜）</th><td>${yen(doc.subtotal)}</td></tr>
        ${doc.tax_breakdown.map(
          (g) => html`<tr class="sub"><th>${rateLabel(g.rate)} ${yen(g.base)}</th><td>${g.rate ? html`消費税 ${yen(g.tax)}` : ''}</td></tr>`,
        )}
        <tr><th>消費税</th><td>${yen(doc.tax)}</td></tr>
        <tr class="${doc.withholding ? '' : 'grand'}"><th>合計（税込）</th><td>${yen(doc.total)}</td></tr>
        ${doc.withholding
          ? html`<tr><th>源泉徴収税</th><td>${yen(-doc.withholding)}</td></tr>
              <tr class="grand"><th>差引ご請求額</th><td>${yen(doc.amount_due)}</td></tr>`
          : ''}
      </table>
    </div>
  </article>`;
}

/** 画面の幅に合わせて紙を縮めて見せる（印刷のときは原寸） */
export function fitSheet(paper, alive) {
  const fit = () => {
    const sheet = paper.querySelector('.sheet');
    if (!sheet) return;
    sheet.style.zoom = '';
    const z = Math.min(1, paper.clientWidth / sheet.offsetWidth);
    if (z < 1) sheet.style.zoom = String(Math.floor(z * 1000) / 1000);
  };
  fit();
  const ro = new ResizeObserver(() => (alive() ? fit() : ro.disconnect()));
  ro.observe(paper);
}

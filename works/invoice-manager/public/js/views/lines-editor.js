// 明細の入力欄（請求書・見積書・定期請求で共通）
import { html, raw, yen, $, $$, icon, options } from '../lib.js';
import { computeTotals, TAX_RATES } from '../calc.js';

export const blankLine = (rate) => ({ name: '', quantity: 1, unit: '', unit_price: '', tax_rate: rate });

/** 「1,000」や全角数字も受け付ける */
export const cleanNumber = (v) =>
  String(v ?? '')
    .replace(/[,，\s]/g, '')
    .replace(/[０-９．－]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));

export function linesCard(items, { hint = '' } = {}) {
  return html`<section class="card">
    <div class="lines-wrap">
      <table class="lines">
        <thead><tr>
          <th class="l-move"></th>
          <th class="l-name">品目</th>
          <th class="l-qty">数量</th>
          <th class="l-unit">単位</th>
          <th class="l-price">単価（税抜）</th>
          <th class="l-rate">税率</th>
          <th class="l-amt">金額</th>
          <th class="l-del"></th>
        </tr></thead>
        <tbody data-lines></tbody>
      </table>
    </div>
    <div class="lines-foot">
      <button type="button" class="btn btn-sm" data-add>${icon('plus')}行を追加</button>
      <span class="muted small">${items.length ? '品目欄を選ぶと登録済みの品目が候補に出ます（入力で絞り込み、↑↓とEnterで選択）。選ぶと単価・単位・税率が入ります。' : ''}値引きは単価をマイナスで入力してください。${hint}</span>
    </div>
  </section>`;
}

export function totalsHtml(t) {
  return html`<dl class="totals-list">
    <div><dt>小計（税抜）</dt><dd>${yen(t.subtotal)}</dd></div>
    ${t.breakdown.map((g) => html`<div class="sub"><dt>${g.rate ? `${g.rate}%対象 ${yen(g.base)}` : `対象外 ${yen(g.base)}`}</dt><dd>${g.rate ? `税 ${yen(g.tax)}` : ''}</dd></div>`)}
    <div><dt>消費税</dt><dd>${yen(t.tax)}</dd></div>
    <div class="${t.withholding ? '' : 'grand'}"><dt>合計（税込）</dt><dd>${yen(t.total)}</dd></div>
    ${t.withholding ? html`<div><dt>源泉徴収税</dt><dd>${yen(-t.withholding)}</dd></div><div class="grand"><dt>差引ご請求額</dt><dd>${yen(t.amount_due)}</dd></div>` : ''}
  </dl>`;
}

/**
 * 明細の入力欄を動かす。
 * state は { lines, tax_rounding, withholding_enabled } を持つオブジェクト（直接書き換える）
 */
export function mountLines({ root, state, items, defaultRate, totalsEl, withholdingAllowed = true, onChange = () => {} }) {
  const linesEl = $('[data-lines]', root);

  function renderLines() {
    linesEl.innerHTML = String(
      html`${state.lines.map(
        (l, i) => html`<tr data-i="${i}">
          <td class="l-move">
            <button type="button" class="icon-btn" data-up title="上へ" ${i === 0 ? raw('disabled') : ''}>${icon('up')}</button>
            <button type="button" class="icon-btn" data-down title="下へ" ${i === state.lines.length - 1 ? raw('disabled') : ''}>${icon('down')}</button>
          </td>
          <td class="l-name"><input data-k="name" value="${l.name}" placeholder="品目・作業内容" aria-label="${i + 1}行目の品目" autocomplete="off" ${items.length ? raw('role="combobox" aria-autocomplete="list" aria-expanded="false"') : ''} /></td>
          <td class="l-qty"><input data-k="quantity" value="${l.quantity}" inputmode="decimal" class="num" aria-label="数量" /></td>
          <td class="l-unit"><input data-k="unit" value="${l.unit}" placeholder="式" aria-label="単位" /></td>
          <td class="l-price"><input data-k="unit_price" value="${l.unit_price}" inputmode="numeric" class="num" placeholder="0" aria-label="単価" /></td>
          <td class="l-rate"><select data-k="tax_rate" aria-label="税率">${options(TAX_RATES.map((t) => [t.rate, t.label]), l.tax_rate)}</select></td>
          <td class="l-amt num" data-amt></td>
          <td class="l-del"><button type="button" class="icon-btn danger" data-del title="この行を削除" ${state.lines.length === 1 ? raw('disabled') : ''}>${icon('x')}</button></td>
        </tr>`,
      )}`,
    );
    renderTotals();
  }

  function renderTotals() {
    const t = computeTotals(
      state.lines.map((l) => ({ ...l, quantity: Number(cleanNumber(l.quantity)) || 0, unit_price: Number(cleanNumber(l.unit_price)) || 0 })),
      { rounding: state.tax_rounding, withholding: withholdingAllowed && !!state.withholding_enabled },
    );
    $$('[data-amt]', linesEl).forEach((td, i) => (td.textContent = yen(t.lines[i].amount)));
    if (totalsEl) totalsEl.innerHTML = String(totalsHtml(t));
    return t;
  }

  function addLine() {
    const last = state.lines[state.lines.length - 1];
    state.lines.push(blankLine(last?.tax_rate ?? defaultRate));
    onChange();
    renderLines();
    $(`tr[data-i="${state.lines.length - 1}"] [data-k=name]`, linesEl).focus();
  }

  linesEl.addEventListener('input', (e) => {
    const tr = e.target.closest('tr[data-i]');
    const key = e.target.dataset.k;
    if (!tr || !key) return;
    state.lines[tr.dataset.i][key] = key === 'tax_rate' ? Number(e.target.value) : e.target.value;
    onChange();
    renderTotals();
  });
  /** 品目を行に入れる（単価・単位・税率も） */
  function applyItem(tr, it, { setName = false } = {}) {
    const line = state.lines[tr.dataset.i];
    if (setName) {
      line.name = it.name;
      $('[data-k=name]', tr).value = it.name;
    }
    Object.assign(line, { unit: it.unit, unit_price: it.unit_price, tax_rate: it.tax_rate });
    $('[data-k=unit]', tr).value = it.unit;
    $('[data-k=unit_price]', tr).value = it.unit_price;
    $('[data-k=tax_rate]', tr).value = it.tax_rate;
    onChange();
    renderTotals();
  }

  // 登録済みの品目名と同じになったら、単価・単位・税率を入れる（手で全部入力した場合）
  linesEl.addEventListener('change', (e) => {
    if (e.target.dataset.k !== 'name') return;
    const it = items.find((x) => x.name === e.target.value);
    if (it) applyItem(e.target.closest('tr[data-i]'), it);
  });

  // ---- 品目の候補一覧 ----
  // ブラウザ標準の候補（datalist）は、押しても出ない・前方一致しか出ないことがあるため自前で出す
  const MAX = 8;
  const box = document.createElement('div');
  box.className = 'suggest';
  box.setAttribute('role', 'listbox');
  box.hidden = true;
  root.append(box);
  let target = null; // 候補を出している品目欄
  let shown = [];
  let active = -1;

  function matches(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const list = items.filter((it) => {
      const text = `${it.name} ${it.category || ''} ${it.note || ''}`.toLowerCase();
      return words.every((w) => text.includes(w));
    });
    const first = words[0] || '';
    return list.sort(
      (a, b) =>
        (first && a.name.toLowerCase().startsWith(first) ? 0 : 1) - (first && b.name.toLowerCase().startsWith(first) ? 0 : 1) ||
        (b.use_count || 0) - (a.use_count || 0) ||
        a.name.localeCompare(b.name, 'ja'),
    );
  }

  function place() {
    if (!target) return;
    const r = target.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    box.style.minWidth = `${Math.min(Math.max(r.width, 320), vw - 16)}px`;
    // 画面の右端・下端からはみ出さないようにする（下に入らなければ品目欄の上に出す）
    const { width: w, height: h } = box.getBoundingClientRect();
    box.style.left = `${Math.max(8, Math.min(r.left, vw - w - 8))}px`;
    const below = r.bottom + 4 + h <= window.innerHeight - 8 || r.top - 4 - h < 8;
    box.style.top = `${below ? r.bottom + 4 : r.top - 4 - h}px`;
  }

  function open(input) {
    if (!items.length) return;
    target = input;
    const all = matches(input.value.trim());
    shown = all.slice(0, MAX);
    active = -1;
    if (!shown.length) return close();
    box.innerHTML = String(html`${shown.map(
      (it, i) => html`<div class="suggest-item" role="option" id="suggest-${i}" data-n="${i}">
        <span class="suggest-name">${it.name}</span>
        ${it.category ? html`<span class="tag">${it.category}</span>` : ''}
        <span class="suggest-price">${yen(it.unit_price)}${it.unit ? ` / ${it.unit}` : ''}</span>
      </div>`,
    )}
    ${all.length > MAX ? html`<div class="suggest-more">ほか ${all.length - MAX}件。入力して絞り込んでください</div>` : ''}`);
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    place();
  }

  function close() {
    box.hidden = true;
    target?.setAttribute('aria-expanded', 'false');
    target?.removeAttribute('aria-activedescendant');
    target = null;
    shown = [];
    active = -1;
  }

  function highlight(n) {
    active = (n + shown.length) % shown.length;
    $$('.suggest-item', box).forEach((el, i) => el.classList.toggle('active', i === active));
    target.setAttribute('aria-activedescendant', `suggest-${active}`);
    $(`#suggest-${active}`, box)?.scrollIntoView({ block: 'nearest' });
  }

  function pick(n) {
    const it = shown[n];
    const tr = target?.closest('tr[data-i]');
    if (!it || !tr) return;
    applyItem(tr, it, { setName: true });
    close();
    $('[data-k=quantity]', tr).focus();
    $('[data-k=quantity]', tr).select();
  }

  linesEl.addEventListener('focusin', (e) => {
    if (e.target.dataset.k === 'name') open(e.target);
  });
  linesEl.addEventListener('input', (e) => {
    if (e.target.dataset.k === 'name') open(e.target);
  });
  linesEl.addEventListener('focusout', (e) => {
    if (e.target === target) close();
  });
  // 候補を押したときに品目欄からフォーカスが外れないようにする
  box.addEventListener('mousedown', (e) => e.preventDefault());
  box.addEventListener('click', (e) => {
    const el = e.target.closest('[data-n]');
    if (el) pick(Number(el.dataset.n));
  });
  box.addEventListener('mousemove', (e) => {
    const el = e.target.closest('[data-n]');
    if (el && Number(el.dataset.n) !== active) highlight(Number(el.dataset.n));
  });
  // ↑↓で選び、Enterで決定、Escで閉じる。行の Enter（次の行へ）より先に処理する
  linesEl.addEventListener(
    'keydown',
    (e) => {
      if (e.isComposing || e.target.dataset.k !== 'name') return;
      if (box.hidden && e.key === 'ArrowDown') {
        open(e.target);
        if (!box.hidden) highlight(0);
        e.preventDefault();
        return;
      }
      if (box.hidden) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        highlight(active + (e.key === 'ArrowDown' ? 1 : -1));
        e.preventDefault();
      } else if (e.key === 'Enter' && active >= 0) {
        e.preventDefault();
        e.stopPropagation();
        pick(active);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
      } else if (e.key === 'Tab') {
        close();
      }
    },
    true,
  );
  window.addEventListener('scroll', place, { passive: true, capture: true });
  window.addEventListener('resize', place);
  // 画面を移ったら後片付けする
  new MutationObserver((_, obs) => {
    if (!root.isConnected) {
      window.removeEventListener('scroll', place, { capture: true });
      window.removeEventListener('resize', place);
      obs.disconnect();
    }
  }).observe(document.body, { childList: true, subtree: true });
  linesEl.addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-i]');
    if (!tr) return;
    const i = Number(tr.dataset.i);
    const L = state.lines;
    if (e.target.closest('[data-del]')) L.splice(i, 1);
    else if (e.target.closest('[data-up]') && i > 0) [L[i - 1], L[i]] = [L[i], L[i - 1]];
    else if (e.target.closest('[data-down]') && i < L.length - 1) [L[i + 1], L[i]] = [L[i], L[i + 1]];
    else return;
    onChange();
    renderLines();
  });
  // 最後の行で Enter を押したら行を足す。途中の行なら次の行へ
  linesEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing || e.target.tagName !== 'INPUT') return;
    e.preventDefault();
    const tr = e.target.closest('tr[data-i]');
    if (Number(tr.dataset.i) === state.lines.length - 1) addLine();
    else $(`tr[data-i="${Number(tr.dataset.i) + 1}"] [data-k="${e.target.dataset.k}"]`, linesEl)?.focus();
  });
  $('[data-add]', root).onclick = addLine;

  renderLines();
  return {
    renderTotals,
    /** 送信用の明細（数字の書き方をそろえる） */
    payload: () => state.lines.map((l) => ({ ...l, quantity: cleanNumber(l.quantity), unit_price: cleanNumber(l.unit_price) })),
  };
}

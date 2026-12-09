// 金額計算・日付・状態の判定。サーバーと画面の両方から読み込む（計算を1か所にまとめるため）。

export const TAX_RATES = [
  { rate: 10, label: '10%' },
  { rate: 8, label: '8%（軽減）' },
  { rate: 0, label: '対象外' },
];

export const ROUNDING = {
  floor: '切り捨て',
  round: '四捨五入',
  ceil: '切り上げ',
};

export const DUE_RULES = {
  next_month_end: '月末締め・翌月末払い',
  month_after_next_end: '月末締め・翌々月末払い',
  'days:7': '発行日から7日後',
  'days:14': '発行日から14日後',
  'days:30': '発行日から30日後',
  'days:60': '発行日から60日後',
};

function roundSigned(x, mode) {
  const sign = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  // 0.1 * 3 のような浮動小数の誤差を、丸める前に吸収する
  const fixed = Math.round(a * 1e6) / 1e6;
  const r = mode === 'ceil' ? Math.ceil(fixed) : mode === 'round' ? Math.round(fixed) : Math.floor(fixed);
  return sign * r;
}

/** 1行の金額（数量×単価、1円未満は四捨五入） */
export function lineAmount(quantity, unitPrice) {
  const q = Number(quantity) || 0;
  const p = Number(unitPrice) || 0;
  return roundSigned(q * p, 'round');
}

/**
 * 源泉徴収税額（報酬・料金の場合）
 * 100万円以下: 10.21% / 100万円超の部分: 20.42%
 */
export function withholdingTax(base) {
  if (!(base > 0)) return 0;
  if (base <= 1_000_000) return Math.floor((base * 1021) / 10000);
  return Math.floor(((base - 1_000_000) * 2042) / 10000) + 102100;
}

/**
 * 適格請求書の書き方に合わせた合計の計算。
 * 消費税は「税率ごとに合計してから1回だけ端数処理」する。
 */
export function computeTotals(lines, { rounding = 'floor', withholding = false } = {}) {
  const groups = new Map();
  let subtotal = 0;
  const outLines = lines.map((l) => {
    const amount = lineAmount(l.quantity, l.unit_price);
    const rate = Number(l.tax_rate) || 0;
    subtotal += amount;
    groups.set(rate, (groups.get(rate) || 0) + amount);
    return { ...l, amount };
  });
  const breakdown = [...groups.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([rate, base]) => ({ rate, base, tax: roundSigned((base * rate) / 100, rounding) }));
  const tax = breakdown.reduce((s, g) => s + g.tax, 0);
  const total = subtotal + tax;
  const wh = withholding ? withholdingTax(subtotal) : 0;
  return { lines: outLines, breakdown, subtotal, tax, total, withholding: wh, amount_due: total - wh };
}

// ---- 日付（すべて "YYYY-MM-DD" の文字列で扱う） ----

const pad = (n) => String(n).padStart(2, '0');

export function toISODate(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function today() {
  return toISODate(new Date());
}

export function isValidDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

export function addDays(iso, days) {
  const [y, m, d] = iso.split('-').map(Number);
  return toISODate(new Date(y, m - 1, d + days));
}

function monthEnd(iso, plusMonths) {
  const [y, m] = iso.split('-').map(Number);
  // 翌月の0日 = その月の末日
  return toISODate(new Date(y, m - 1 + plusMonths + 1, 0));
}

/** 支払条件から支払期限を出す */
export function dueDateFor(issueDate, rule) {
  if (!isValidDate(issueDate)) return '';
  if (rule === 'next_month_end') return monthEnd(issueDate, 1);
  if (rule === 'month_after_next_end') return monthEnd(issueDate, 2);
  const m = /^days:(\d{1,3})$/.exec(rule || '');
  return addDays(issueDate, m ? Number(m[1]) : 30);
}

// ---- 状態 ----

export const STATUS = {
  draft: { label: '下書き', tone: 'gray' },
  issued: { label: '未入金', tone: 'blue' },
  partial: { label: '一部入金', tone: 'amber' },
  overdue: { label: '期限超過', tone: 'red' },
  overdue_partial: { label: '期限超過・一部入金', tone: 'red' },
  paid: { label: '入金済み', tone: 'green' },
  void: { label: '取消', tone: 'muted' },
  sent: { label: '提出済み', tone: 'blue' },
  accepted: { label: '受注', tone: 'green' },
  rejected: { label: '失注', tone: 'muted' },
};

/** 保存されている状態と入金・期限から、画面に出す状態を決める */
export function displayStatus(doc, todayISO = today()) {
  if (doc.kind === 'invoice' && doc.status === 'issued') {
    const late = doc.due_date && doc.due_date < todayISO;
    // 一部入金があると状態は変更できないため、期限超過でも一部入金と分かるようにする
    if (late) return doc.paid_amount > 0 ? 'overdue_partial' : 'overdue';
    if (doc.paid_amount > 0) return 'partial';
  }
  return doc.status;
}

/** 支払期限を過ぎているか（一部入金ありも含む） */
export const isOverdue = (displayStatus) => displayStatus === 'overdue' || displayStatus === 'overdue_partial';

// ---- 定期請求 ----

export const INTERVALS = [
  [1, '毎月'],
  [2, '2か月ごと'],
  [3, '3か月ごと'],
  [6, '半年ごと'],
  [12, '毎年'],
];

/** 作成日の選択肢（0 = 月末）。29〜31日は月によってないため、月末で指定する */
export const RUN_DAYS = [...Array.from({ length: 28 }, (_, i) => [i + 1, `${i + 1}日`]), [0, '月末']];

/** "YYYY-MM" と日（0 = 月末）から日付を作る */
export function scheduleDate(month, day) {
  const [y, m] = month.split('-').map(Number);
  const last = new Date(y, m, 0).getDate();
  const d = day === 0 ? last : Math.min(day, last);
  return toISODate(new Date(y, m - 1, d));
}

export function addMonths(month, n) {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(y, m - 1 + n, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
}

/** 次の作成日 */
export function nextRunDate(iso, intervalMonths, day) {
  return scheduleDate(addMonths(iso.slice(0, 7), intervalMonths), day);
}

/** 件名・品目・備考の {年} {月} {前月} {翌月} を、作成日の値に置き換える */
export function fillPlaceholders(text, iso) {
  if (!text) return text || '';
  const [y, m] = iso.split('-').map(Number);
  const prev = m === 1 ? 12 : m - 1;
  const next = m === 12 ? 1 : m + 1;
  return text
    .replaceAll('{年}', String(y))
    .replaceAll('{月}', String(m))
    .replaceAll('{前月}', String(prev))
    .replaceAll('{翌月}', String(next));
}

export function scheduleLabel(intervalMonths, day) {
  const every = INTERVALS.find(([n]) => n === intervalMonths)?.[1] || `${intervalMonths}か月ごと`;
  return `${every} ${day === 0 ? '月末' : `${day}日`}`;
}

// ---------------- 会計年度 ----------------
/** 会計年度の期間。開始月が1月なら暦年、4月なら「2026年4月〜2027年3月」を2026年度とする */
export function fiscalPeriod(year, startMonth = 1) {
  const y = Number(year);
  const m = Number(startMonth) || 1;
  const from = `${y}-${String(m).padStart(2, '0')}-01`;
  const endMonth = addMonths(from.slice(0, 7), 11);
  const to = scheduleDate(endMonth, 0);
  const label = m === 1 ? `${y}年` : `${y}年度（${y}年${m}月〜${endMonth.slice(0, 4)}年${Number(endMonth.slice(5))}月）`;
  const months = Array.from({ length: 12 }, (_, i) => addMonths(from.slice(0, 7), i));
  return { year: y, from, to, label, months };
}

/** 日付が属する会計年度 */
export function fiscalYearOf(iso, startMonth = 1) {
  const y = Number(iso.slice(0, 4));
  return Number(iso.slice(5, 7)) >= (Number(startMonth) || 1) ? y : y - 1;
}

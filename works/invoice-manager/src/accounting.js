// 確定申告・会計ソフト連携のための集計と出力
import { fiscalPeriod } from '../public/js/calc.js';

// 集計の対象: 発行した請求書（下書き・取消は含めない）。売上は請求日で計上する（発生主義）
const BILLED = "kind = 'invoice' AND status IN ('issued', 'paid')";

const slash = (iso) => (iso ? iso.replaceAll('-', '/') : '');

/** freee の税区分名（公式サンプルの表記） */
const FREEE_TAX = { 10: '課税売上10%', 8: '課税売上8%（軽）', 0: '対象外' };
/** マネーフォワード クラウド会計の税区分名（正式名称） */
const MF_TAX = { 10: '課税売上 10%', 8: '課税売上 (軽)8%', 0: '対象外' };

/** 指定日の時点で入金されていない請求額（売掛金の残高） */
function receivableAt(db, iso) {
  const billed = db.get(`SELECT COALESCE(SUM(amount_due), 0) AS n FROM documents WHERE ${BILLED} AND issue_date <= ?`, iso).n;
  const paid = db.get(
    `SELECT COALESCE(SUM(p.amount), 0) AS n FROM payments p JOIN documents d ON d.id = p.document_id
      WHERE d.kind = 'invoice' AND d.status IN ('issued', 'paid') AND d.issue_date <= ? AND p.paid_on <= ?`,
    iso,
    iso,
  ).n;
  return billed - paid;
}

export function annualReport(db, year) {
  const settings = db.getSettings();
  const p = fiscalPeriod(year, settings.fiscal_start_month);
  const range = [p.from, p.to];

  const sumCols = `COUNT(*) AS count, COALESCE(SUM(subtotal), 0) AS subtotal, COALESCE(SUM(tax), 0) AS tax,
    COALESCE(SUM(total), 0) AS total, COALESCE(SUM(withholding), 0) AS withholding, COALESCE(SUM(amount_due), 0) AS amount_due`;
  const totals = db.get(`SELECT ${sumCols} FROM documents WHERE ${BILLED} AND issue_date BETWEEN ? AND ?`, ...range);
  const received = db.get(
    `SELECT COALESCE(SUM(p.amount), 0) AS n FROM payments p JOIN documents d ON d.id = p.document_id
      WHERE d.kind = 'invoice' AND p.paid_on BETWEEN ? AND ?`,
    ...range,
  ).n;

  const byMonth = db.all(
    `SELECT substr(issue_date, 1, 7) AS month, ${sumCols} FROM documents
      WHERE ${BILLED} AND issue_date BETWEEN ? AND ? GROUP BY month`,
    ...range,
  );
  const paidByMonth = db.all(
    `SELECT substr(p.paid_on, 1, 7) AS month, SUM(p.amount) AS received FROM payments p JOIN documents d ON d.id = p.document_id
      WHERE d.kind = 'invoice' AND p.paid_on BETWEEN ? AND ? GROUP BY month`,
    ...range,
  );
  const empty = { count: 0, subtotal: 0, tax: 0, total: 0, withholding: 0, amount_due: 0 };
  const months = p.months.map((m) => ({
    ...empty,
    ...byMonth.find((x) => x.month === m),
    month: m,
    received: paidByMonth.find((x) => x.month === m)?.received || 0,
  }));

  const taxRates = db.all(
    `SELECT CAST(json_extract(j.value, '$.rate') AS INTEGER) AS rate,
            SUM(json_extract(j.value, '$.base')) AS base, SUM(json_extract(j.value, '$.tax')) AS tax
       FROM documents d, json_each(d.tax_breakdown) j
      WHERE d.kind = 'invoice' AND d.status IN ('issued', 'paid') AND d.issue_date BETWEEN ? AND ?
      GROUP BY rate ORDER BY rate DESC`,
    ...range,
  );

  const clients = db.all(
    `SELECT d.client_id, COALESCE(c.name, MAX(d.client_name)) AS client_name, ${sumCols.replaceAll('SUM(', 'SUM(d.')},
            (SELECT COALESCE(SUM(p.amount), 0) FROM payments p JOIN documents x ON x.id = p.document_id
              WHERE x.client_id = d.client_id AND x.kind = 'invoice' AND p.paid_on BETWEEN ? AND ?) AS received
       FROM documents d LEFT JOIN clients c ON c.id = d.client_id
      WHERE d.kind = 'invoice' AND d.status IN ('issued', 'paid') AND d.issue_date BETWEEN ? AND ?
      GROUP BY d.client_id ORDER BY total DESC`,
    ...range,
    ...range,
  );

  const drafts = db.get(
    "SELECT COUNT(*) AS n FROM documents WHERE kind = 'invoice' AND status = 'draft' AND issue_date BETWEEN ? AND ?",
    ...range,
  ).n;
  const years = db
    .all("SELECT DISTINCT substr(issue_date, 1, 4) AS y FROM documents WHERE kind = 'invoice' ORDER BY y DESC")
    .map((r) => Number(r.y));

  const dayBefore = new Date(`${p.from}T00:00:00`);
  dayBefore.setDate(dayBefore.getDate() - 1);
  const startIso = `${dayBefore.getFullYear()}-${String(dayBefore.getMonth() + 1).padStart(2, '0')}-${String(dayBefore.getDate()).padStart(2, '0')}`;

  return {
    period: { year: p.year, from: p.from, to: p.to, label: p.label },
    totals: { ...totals, received },
    receivable: { start: receivableAt(db, startIso), end: receivableAt(db, p.to) },
    months,
    tax_rates: taxRates,
    clients,
    drafts,
    years,
    settings: pickAccounting(settings),
  };
}

export const pickAccounting = (s) => ({
  business_type: s.business_type,
  fiscal_start_month: s.fiscal_start_month,
  acct_sales: s.acct_sales,
  acct_receivable: s.acct_receivable,
  acct_withholding: s.acct_withholding,
  acct_bank: s.acct_bank,
  freee_wallet: s.freee_wallet,
  registration_number: s.registration_number,
});

function billedDocs(db, from, to) {
  return db.all(
    `SELECT id, number, client_name, title, issue_date, due_date, withholding, amount_due, tax_breakdown
       FROM documents WHERE ${BILLED} AND issue_date BETWEEN ? AND ? ORDER BY issue_date, number`,
    from,
    to,
  );
}

const paymentsOf = (db, docId, upTo) =>
  db.all('SELECT paid_on, amount, method FROM payments WHERE document_id = ? AND paid_on <= ? ORDER BY paid_on, id', docId, upTo);

export const FREEE_HEADER = [
  '収支区分', '管理番号', '発生日', '決済期日', '取引先コード', '取引先', '勘定科目', '税区分', '金額', '税計算区分', '税額',
  '備考', '品目', '部門', 'メモタグ（複数指定可、カンマ区切り）', 'セグメント1', 'セグメント2', 'セグメント3', '決済日', '決済口座', '決済金額',
];

/**
 * freee会計「取引のインポート」用の行。
 * 1枚の請求書 = 1つの取引。税率ごとに行を分け、源泉徴収税はマイナスの内訳行にする。
 * withPayments のときは、記録済みの入金を決済として付ける（口座名が必要）
 */
export function freeeRows(db, { from, to, withPayments = false, paidUpTo = '9999-12-31' }) {
  const s = db.getSettings();
  const wallet = (method) => (method === '現金' ? '現金' : s.freee_wallet);
  const rows = [];
  for (const d of billedDocs(db, from, to)) {
    const groups = JSON.parse(d.tax_breakdown).filter((g) => g.base !== 0 || g.tax !== 0);
    if (!groups.length) continue;
    const pays = withPayments ? paymentsOf(db, d.id, paidUpTo) : [];
    const settle = (p) => (p ? [slash(p.paid_on), wallet(p.method), p.amount] : ['', '', '']);
    groups.forEach((g, i) => {
      const head = i === 0;
      rows.push([
        head ? '収入' : '', head ? d.number : '', head ? slash(d.issue_date) : '', head ? slash(d.due_date) : '', '',
        head ? d.client_name : '', s.acct_sales, FREEE_TAX[g.rate] ?? `課税売上${g.rate}%`, g.base + g.tax, '内税', g.tax,
        head ? d.title : '', '', '', '', '', '', '', ...settle(head ? pays[0] : null),
      ]);
    });
    if (d.withholding) {
      rows.push(['', '', '', '', '', '', s.acct_withholding, '対象外', -d.withholding, '', '', '源泉徴収税', '', '', '', '', '', '', '', '', '']);
    }
    // 2回目以降の入金は、決済の列だけの行で続ける
    for (const p of pays.slice(1)) rows.push([...Array(18).fill(''), ...settle(p)]);
  }
  return rows;
}

export const MF_HEADER = [
  '取引No', '取引日', '借方勘定科目', '借方補助科目', '借方部門', '借方取引先', '借方税区分', '借方インボイス', '借方金額(円)', '借方税額',
  '貸方勘定科目', '貸方補助科目', '貸方部門', '貸方取引先', '貸方税区分', '貸方インボイス', '貸方金額(円)', '貸方税額',
  '摘要', '仕訳メモ', 'タグ', 'MF仕訳タイプ', '決算整理仕訳', '作成日時', '作成者', '最終更新日時', '最終更新者',
];

/**
 * マネーフォワード クラウド会計「仕訳帳のインポート」用の行。
 * 請求日に「売掛金 / 売上高」、入金日に「普通預金 / 売掛金」を計上する。
 * 同じ取引Noの行は1つの仕訳（複合仕訳）になる
 */
export function mfRows(db, { from, to }) {
  const s = db.getSettings();
  const rows = [];
  let no = 0;
  const row = (date, dr, drTax, cr, crTax, amount, client, memo) => [
    no, slash(date), dr, '', '', client, drTax, '', amount, '', cr, '', '', client, crTax, '', amount, '', memo, '', '', '', '', '', '', '', '',
  ];
  const entries = [];
  for (const d of billedDocs(db, from, to)) {
    const memo = `${d.number} ${d.title}`.trim();
    const lines = JSON.parse(d.tax_breakdown)
      .filter((g) => g.base !== 0 || g.tax !== 0)
      .map((g) => [d.issue_date, s.acct_receivable, '対象外', s.acct_sales, MF_TAX[g.rate] ?? `課税売上 ${g.rate}%`, g.base + g.tax, d.client_name, memo]);
    if (d.withholding) lines.push([d.issue_date, s.acct_withholding, '対象外', s.acct_receivable, '対象外', d.withholding, d.client_name, `${memo}（源泉徴収税）`]);
    if (lines.length) entries.push({ date: d.issue_date, order: 0, lines });
  }
  const pays = db.all(
    `SELECT p.paid_on, p.amount, p.method, d.number, d.client_name FROM payments p JOIN documents d ON d.id = p.document_id
      WHERE d.kind = 'invoice' AND p.paid_on BETWEEN ? AND ? ORDER BY p.paid_on, p.id`,
    from,
    to,
  );
  for (const p of pays) {
    const debit = p.method === '現金' ? '現金' : s.acct_bank;
    entries.push({ date: p.paid_on, order: 1, lines: [[p.paid_on, debit, '対象外', s.acct_receivable, '対象外', p.amount, p.client_name, `${p.number} 入金`]] });
  }
  entries.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.order - b.order));
  for (const e of entries) {
    no += 1;
    for (const l of e.lines) rows.push(row(...l));
  }
  return rows;
}

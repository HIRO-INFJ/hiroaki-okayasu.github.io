import { HttpError, bad, v, paging, likeParam } from '../http.js';
import { computeTotals, dueDateFor, addDays, today, TAX_RATES, ROUNDING, displayStatus } from '../../public/js/calc.js';

const KINDS = ['invoice', 'quote'];
const KIND_LABEL = { invoice: '請求書', quote: '見積書' };
const RATE_VALUES = TAX_RATES.map((t) => t.rate);
const STATUSES = {
  invoice: ['draft', 'issued', 'paid', 'void'],
  quote: ['draft', 'sent', 'accepted', 'rejected'],
};
const MAX_LINES = 200;
const NOW_SQL = "strftime('%Y-%m-%d %H:%M:%S','now','localtime')";

const ISSUER_KEYS = ['company_name', 'representative', 'registration_number', 'postal_code', 'address', 'phone', 'email', 'bank_info'];
const CLIENT_KEYS = ['name', 'honorific', 'department', 'contact_name', 'postal_code', 'address', 'email', 'phone'];
const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k] ?? '']));

/** 明細の行をチェックして整える（請求書・見積書・定期請求で共通） */
export function cleanLines(lines) {
  if (!Array.isArray(lines)) lines = [];
  if (lines.length > MAX_LINES) throw bad(`明細は${MAX_LINES}行までです`);
  const clean = lines
    .map((l, i) => {
      const row = `${i + 1}行目の`;
      const name = v.str(l.name, `${row}品目`, { max: 200 });
      if (!name && !Number(l.unit_price)) return null; // 何も入力していない行は捨てる
      if (!name) throw bad(`${row}品目を入力してください`);
      return {
        name,
        quantity: v.num(l.quantity ?? 1, `${row}数量`, { min: -1e7, max: 1e7 }),
        unit: v.str(l.unit, `${row}単位`, { max: 10 }),
        unit_price: v.int(l.unit_price ?? 0, `${row}単価`, { min: -1e10, max: 1e10 }),
        tax_rate: v.oneOf(Number(l.tax_rate), `${row}税率`, RATE_VALUES),
      };
    })
    .filter(Boolean);
  if (!clean.length) throw bad('明細を1行以上入力してください', 'lines');
  return clean;
}

/** 書類の作成・読み出しの中身。API と定期請求の自動作成の両方から使う */
export function docService(db) {
  // 番号は「接頭辞-発行年-連番4桁」。年が変わると1から
  function nextNumber(kind, issueDate) {
    const s = db.getSettings();
    const prefix = kind === 'invoice' ? s.invoice_prefix : s.quote_prefix;
    const head = `${prefix}-${issueDate.slice(0, 4)}-`;
    const row = db.get(
      `SELECT MAX(CAST(substr(number, ?) AS INTEGER)) AS n FROM documents
        WHERE kind = ? AND substr(number, 1, ?) = ? AND substr(number, ?) GLOB '[0-9]*'`,
      head.length + 1,
      kind,
      head.length,
      head,
      head.length + 1,
    );
    return head + String((row?.n || 0) + 1).padStart(4, '0');
  }

  function loadDoc(id) {
    const d = db.get('SELECT * FROM documents WHERE id = ?', id);
    if (!d) throw new HttpError(404, '書類が見つかりません');
    return d;
  }

  function fullDoc(id) {
    const d = loadDoc(id);
    const lines = db.all(
      'SELECT id, position, name, quantity, unit, unit_price, tax_rate, amount FROM document_lines WHERE document_id = ? ORDER BY position',
      id,
    );
    const payments =
      d.kind === 'invoice'
        ? db.all(
            `SELECT p.*, u.name AS created_by_name FROM payments p LEFT JOIN users u ON u.id = p.created_by
              WHERE p.document_id = ? ORDER BY p.paid_on, p.id`,
            id,
          )
        : [];
    const source = d.source_id ? db.get('SELECT id, kind, number FROM documents WHERE id = ?', d.source_id) : null;
    const derived = db.all('SELECT id, kind, number, status FROM documents WHERE source_id = ? ORDER BY id', id);
    const people = db.get(
      `SELECT (SELECT name FROM users WHERE id = ?) AS created_by_name, (SELECT name FROM users WHERE id = ?) AS updated_by_name`,
      d.created_by,
      d.updated_by,
    );
    return {
      ...d,
      client: JSON.parse(d.client_snapshot),
      issuer: JSON.parse(d.issuer_snapshot),
      tax_breakdown: JSON.parse(d.tax_breakdown),
      client_snapshot: undefined,
      issuer_snapshot: undefined,
      display_status: displayStatus(d),
      lines,
      payments,
      source,
      derived,
      recurring: d.recurring_id ? db.get('SELECT id, name FROM recurring WHERE id = ?', d.recurring_id) : null,
      ...people,
    };
  }

  /** 入金の合計を出し直し、全額そろったら「入金済み」、足りなくなったら「未入金」に戻す */
  function recalcPaid(id) {
    const d = loadDoc(id);
    const paid = db.get('SELECT COALESCE(SUM(amount), 0) AS s FROM payments WHERE document_id = ?', id).s;
    let status = d.status;
    if (d.status === 'issued' && paid >= d.amount_due && d.amount_due > 0) status = 'paid';
    if (d.status === 'paid' && paid < d.amount_due) status = 'issued';
    db.run('UPDATE documents SET paid_amount = ?, status = ? WHERE id = ?', paid, status, id);
    return status;
  }

  function docInput(b, kind) {
    const clean = cleanLines(b.lines);
    const issue_date = v.date(b.issue_date, kind === 'invoice' ? '請求日' : '見積日', { field: 'issue_date' });
    const due_date = v.date(b.due_date, kind === 'invoice' ? '支払期限' : '有効期限', { required: false, field: 'due_date' });
    if (due_date && due_date < issue_date) throw bad('期限が発行日より前の日付になっています', 'due_date');
    return {
      client_id: v.id(b.client_id),
      number: v.str(b.number, '番号', { max: 40, field: 'number' }),
      title: v.str(b.title, '件名', { max: 200 }),
      issue_date,
      due_date,
      notes: v.str(b.notes, '備考', { max: 2000 }),
      tax_rounding: v.oneOf(b.tax_rounding || db.getSettings().tax_rounding, '端数処理', Object.keys(ROUNDING)),
      withholding_enabled: kind === 'invoice' && b.withholding_enabled ? 1 : 0,
      lines: clean,
    };
  }

  function snapshots(clientId) {
    const client = db.get('SELECT * FROM clients WHERE id = ?', clientId);
    if (!client) throw bad('取引先を選択してください', 'client_id');
    return { client, clientSnap: JSON.stringify(pick(client, CLIENT_KEYS)), issuerSnap: JSON.stringify(pick(db.getSettings(), ISSUER_KEYS)) };
  }

  function writeLines(docId, lines) {
    db.run('DELETE FROM document_lines WHERE document_id = ?', docId);
    lines.forEach((l, i) =>
      db.run(
        'INSERT INTO document_lines(document_id, position, name, quantity, unit, unit_price, tax_rate, amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        docId, i, l.name, l.quantity, l.unit, l.unit_price, l.tax_rate, l.amount,
      ),
    );
  }

  /** 新しい書類を作成（新規・複製・変換で共通） */
  function insertDoc(userId, kind, input, { status = 'draft', sourceId = null, recurringId = null } = {}) {
    const { client, clientSnap, issuerSnap } = snapshots(input.client_id);
    const t = computeTotals(input.lines, { rounding: input.tax_rounding, withholding: !!input.withholding_enabled });
    const number = input.number || nextNumber(kind, input.issue_date);
    const { lastInsertRowid } = db.run(
      `INSERT INTO documents(kind, number, client_id, client_name, client_snapshot, issuer_snapshot, title, issue_date, due_date,
         status, tax_rounding, withholding_enabled, subtotal, tax, total, withholding, amount_due, tax_breakdown, notes,
         source_id, recurring_id, created_by, updated_by, issued_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      kind, number, client.id, client.name, clientSnap, issuerSnap, input.title, input.issue_date, input.due_date,
      status, input.tax_rounding, input.withholding_enabled, t.subtotal, t.tax, t.total, t.withholding, t.amount_due,
      JSON.stringify(t.breakdown), input.notes, sourceId, recurringId, userId, userId, status === 'issued' ? new Date().toISOString() : null,
    );
    const id = Number(lastInsertRowid);
    writeLines(id, t.lines);
    return { id, number };
  }

  return { nextNumber, loadDoc, fullDoc, recalcPaid, docInput, snapshots, writeLines, insertDoc };
}

export default function documentRoutes(r, { db }) {
  const { nextNumber, loadDoc, fullDoc, recalcPaid, docInput, snapshots, writeLines, insertDoc } = docService(db);

  // ---------------- 一覧 ----------------
  r.get('/api/documents', (ctx) => {
    const q = ctx.query;
    const kind = v.oneOf(q.get('kind') || 'invoice', '種類', KINDS);
    const where = ['d.kind = ?'];
    const params = [kind];
    const t = today();
    const status = q.get('status') || '';
    switch (status) {
      case '':
        break;
      case 'unpaid':
        where.push("d.status = 'issued'");
        break;
      case 'overdue':
        where.push("d.status = 'issued' AND d.due_date < ?");
        params.push(t);
        break;
      case 'partial':
        where.push("d.status = 'issued' AND d.paid_amount > 0");
        break;
      case 'active':
        where.push("d.status <> 'void'");
        break;
      default:
        where.push('d.status = ?');
        params.push(v.oneOf(status, '状態', STATUSES[kind]));
    }
    if (q.get('client_id')) {
      where.push('d.client_id = ?');
      params.push(v.id(q.get('client_id')));
    }
    if (q.get('from')) {
      where.push('d.issue_date >= ?');
      params.push(v.date(q.get('from'), '開始日'));
    }
    if (q.get('to')) {
      where.push('d.issue_date <= ?');
      params.push(v.date(q.get('to'), '終了日'));
    }
    const text = (q.get('q') || '').trim();
    if (text) {
      const p = likeParam(text);
      where.push("(d.number LIKE ? ESCAPE '\\' OR d.title LIKE ? ESCAPE '\\' OR d.client_name LIKE ? ESCAPE '\\')");
      params.push(p, p, p);
    }
    const SORTS = {
      issue_date_desc: 'd.issue_date DESC, d.id DESC',
      issue_date_asc: 'd.issue_date ASC, d.id ASC',
      due_date_asc: "COALESCE(d.due_date, '9999') ASC, d.id ASC",
      due_date_desc: 'd.due_date DESC, d.id DESC',
      number_desc: 'd.number DESC',
      number_asc: 'd.number ASC',
      total_desc: 'd.total DESC, d.id DESC',
      total_asc: 'd.total ASC, d.id ASC',
      client_asc: 'd.client_name COLLATE NOCASE ASC, d.issue_date DESC',
      client_desc: 'd.client_name COLLATE NOCASE DESC, d.issue_date DESC',
    };
    const order = SORTS[q.get('sort')] || SORTS.issue_date_desc;
    const { page, per, offset } = paging(q);
    const w = where.join(' AND ');
    const agg = db.get(
      `SELECT COUNT(*) AS n,
              COALESCE(SUM(CASE WHEN d.status <> 'void' THEN d.total END), 0) AS total,
              COALESCE(SUM(CASE WHEN d.status = 'issued' THEN d.amount_due - d.paid_amount END), 0) AS balance
         FROM documents d WHERE ${w}`,
      ...params,
    );
    const rows = db
      .all(
        `SELECT d.id, d.kind, d.number, d.client_id, d.client_name, d.title, d.issue_date, d.due_date, d.status,
                d.total, d.amount_due, d.paid_amount, d.withholding,
                (SELECT x.id FROM documents x WHERE x.source_id = d.id LIMIT 1) AS derived_id
           FROM documents d WHERE ${w} ORDER BY ${order} LIMIT ? OFFSET ?`,
        ...params,
        per,
        offset,
      )
      .map((d) => ({ ...d, display_status: displayStatus(d, t) }));
    return { rows, total: agg.n, sums: { total: agg.total, balance: agg.balance }, page, per };
  });

  r.get('/api/documents/next-number', (ctx) => {
    const kind = v.oneOf(ctx.query.get('kind'), '種類', KINDS);
    const date = v.date(ctx.query.get('issue_date') || today(), '日付');
    return { number: nextNumber(kind, date) };
  });

  r.get('/api/documents/:id', (ctx) => fullDoc(v.id(ctx.params.id)));

  // ---------------- 作成・更新・削除 ----------------
  r.post('/api/documents', (ctx) => {
    const kind = v.oneOf(ctx.body.kind, '種類', KINDS);
    const input = docInput(ctx.body, kind);
    const status = ctx.body.status === 'issued' && kind === 'invoice' ? 'issued' : ctx.body.status === 'sent' && kind === 'quote' ? 'sent' : 'draft';
    return db.tx(() => {
      const { id, number } = insertDoc(ctx.user.id, kind, input, { status });
      db.audit(ctx.user.id, 'create', kind, id, `${KIND_LABEL[kind]} ${number} を作成${status !== 'draft' ? '（発行）' : ''}`);
      return fullDoc(id);
    });
  });

  r.put('/api/documents/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    return db.tx(() => {
      const d = loadDoc(id);
      if (d.status === 'void') throw new HttpError(409, '取消した書類は変更できません。下書きに戻してから変更してください');
      const input = docInput(ctx.body, d.kind);
      const t = computeTotals(input.lines, { rounding: input.tax_rounding, withholding: !!input.withholding_enabled });
      const { client, clientSnap, issuerSnap } = snapshots(input.client_id);
      const number = input.number || d.number;
      db.run(
        `UPDATE documents SET number = ?, client_id = ?, client_name = ?, client_snapshot = ?, issuer_snapshot = ?, title = ?,
                issue_date = ?, due_date = ?, tax_rounding = ?, withholding_enabled = ?, subtotal = ?, tax = ?, total = ?,
                withholding = ?, amount_due = ?, tax_breakdown = ?, notes = ?, updated_by = ?, updated_at = ${NOW_SQL}
          WHERE id = ?`,
        number, client.id, client.name, clientSnap, issuerSnap, input.title, input.issue_date, input.due_date,
        input.tax_rounding, input.withholding_enabled, t.subtotal, t.tax, t.total, t.withholding, t.amount_due,
        JSON.stringify(t.breakdown), input.notes, ctx.user.id, id,
      );
      writeLines(id, t.lines);
      if (ctx.body.status === 'issued' && d.kind === 'invoice' && d.status === 'draft') {
        db.run("UPDATE documents SET status = 'issued', issued_at = ? WHERE id = ?", new Date().toISOString(), id);
      }
      if (d.kind === 'invoice') recalcPaid(id);
      const note = d.status === 'draft' ? '' : '（発行後の変更）';
      db.audit(ctx.user.id, 'update', d.kind, id, `${KIND_LABEL[d.kind]} ${number} を変更${note}`);
      return fullDoc(id);
    });
  });

  r.del('/api/documents/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    return db.tx(() => {
      const d = loadDoc(id);
      if (d.kind === 'invoice' && d.status !== 'draft') {
        throw new HttpError(409, '発行済みの請求書は削除できません（欠番を防ぐため）。「取消」をご利用ください');
      }
      db.run('DELETE FROM documents WHERE id = ?', id);
      db.audit(ctx.user.id, 'delete', d.kind, id, `${KIND_LABEL[d.kind]} ${d.number} を削除`);
      return { ok: true };
    });
  });

  // ---------------- 状態の変更 ----------------
  r.post('/api/documents/:id/status', (ctx) => {
    const id = v.id(ctx.params.id);
    return db.tx(() => {
      const d = loadDoc(id);
      const to = v.oneOf(ctx.body.status, '状態', STATUSES[d.kind]);
      const hasPayments = d.paid_amount > 0 || db.get('SELECT 1 FROM payments WHERE document_id = ? LIMIT 1', id);
      if (d.kind === 'invoice') {
        const allowed = {
          draft: ['issued', 'void'],
          issued: ['draft', 'void'],
          paid: ['void'],
          void: ['draft'],
        }[d.status];
        if (to === 'paid') throw bad('入金済みにするには、入金を記録してください');
        if (!allowed.includes(to)) throw bad('その状態には変更できません');
        if (hasPayments && (to === 'void' || to === 'draft')) {
          throw new HttpError(409, '入金記録があるため変更できません。先に入金記録を削除してください');
        }
      }
      const labels = { draft: '下書きに戻す', issued: '発行', void: '取消', sent: '提出済み', accepted: '受注', rejected: '失注' };
      db.run(
        `UPDATE documents SET status = ?, issued_at = CASE WHEN ? = 'issued' THEN ? ELSE issued_at END, updated_by = ?, updated_at = ${NOW_SQL} WHERE id = ?`,
        to, to, new Date().toISOString(), ctx.user.id, id,
      );
      if (d.kind === 'invoice') recalcPaid(id);
      db.audit(ctx.user.id, 'status', d.kind, id, `${KIND_LABEL[d.kind]} ${d.number}：${labels[to]}`);
      return fullDoc(id);
    });
  });

  function linesOf(id) {
    return db.all('SELECT name, quantity, unit, unit_price, tax_rate FROM document_lines WHERE document_id = ? ORDER BY position', id);
  }

  r.post('/api/documents/:id/duplicate', (ctx) => {
    const id = v.id(ctx.params.id);
    return db.tx(() => {
      const d = loadDoc(id);
      const client = db.get('SELECT payment_terms FROM clients WHERE id = ?', d.client_id);
      const s = db.getSettings();
      const issue = today();
      const due = d.kind === 'invoice' ? dueDateFor(issue, client?.payment_terms || s.default_due_rule) : addDays(issue, s.quote_valid_days);
      const input = {
        client_id: d.client_id, number: '', title: d.title, issue_date: issue, due_date: due, notes: d.notes,
        tax_rounding: d.tax_rounding, withholding_enabled: d.withholding_enabled, lines: linesOf(id),
      };
      const created = insertDoc(ctx.user.id, d.kind, input);
      db.audit(ctx.user.id, 'create', d.kind, created.id, `${KIND_LABEL[d.kind]} ${d.number} を複製して ${created.number} を作成`);
      return { id: created.id };
    });
  });

  // 見積書 → 請求書
  r.post('/api/documents/:id/convert', (ctx) => {
    const id = v.id(ctx.params.id);
    return db.tx(() => {
      const d = loadDoc(id);
      if (d.kind !== 'quote') throw bad('請求書に変換できるのは見積書のみです');
      const client = db.get('SELECT payment_terms FROM clients WHERE id = ?', d.client_id);
      const s = db.getSettings();
      const issue = today();
      const input = {
        client_id: d.client_id, number: '', title: d.title, issue_date: issue,
        due_date: dueDateFor(issue, client?.payment_terms || s.default_due_rule),
        notes: s.invoice_notes || '', tax_rounding: d.tax_rounding, withholding_enabled: 0, lines: linesOf(id),
      };
      const created = insertDoc(ctx.user.id, 'invoice', input, { sourceId: id });
      if (d.status !== 'accepted') db.run("UPDATE documents SET status = 'accepted' WHERE id = ?", id);
      db.audit(ctx.user.id, 'create', 'invoice', created.id, `見積書 ${d.number} から請求書 ${created.number} を作成`);
      return { id: created.id };
    });
  });

  // ---------------- 入金 ----------------
  r.post('/api/documents/:id/payments', (ctx) => {
    const id = v.id(ctx.params.id);
    const b = ctx.body;
    const paid_on = v.date(b.paid_on, '入金日', { field: 'paid_on' });
    const amount = v.int(b.amount, '金額', { min: -1e10, max: 1e10, field: 'amount' });
    if (amount === 0) throw bad('金額を入力してください', 'amount');
    const method = v.str(b.method || '銀行振込', '方法', { max: 30 });
    const note = v.str(b.note, 'メモ', { max: 300 });
    return db.tx(() => {
      const d = loadDoc(id);
      if (d.kind !== 'invoice') throw bad('入金は請求書にのみ記録できます');
      if (!['issued', 'paid'].includes(d.status)) throw new HttpError(409, '入金は発行済みの請求書にのみ記録できます');
      db.run(
        'INSERT INTO payments(document_id, paid_on, amount, method, note, created_by) VALUES (?, ?, ?, ?, ?, ?)',
        id, paid_on, amount, method, note, ctx.user.id,
      );
      const status = recalcPaid(id);
      db.audit(ctx.user.id, 'payment', 'invoice', id, `請求書 ${d.number} に入金 ${amount.toLocaleString('ja-JP')}円を記録${status === 'paid' ? '（入金済み）' : ''}`);
      return fullDoc(id);
    });
  });

  r.del('/api/payments/:id', (ctx) => {
    const pid = v.id(ctx.params.id);
    return db.tx(() => {
      const p = db.get('SELECT * FROM payments WHERE id = ?', pid);
      if (!p) throw new HttpError(404, '入金記録が見つかりません');
      const d = loadDoc(p.document_id);
      db.run('DELETE FROM payments WHERE id = ?', pid);
      recalcPaid(d.id);
      db.audit(ctx.user.id, 'delete', 'payment', pid, `請求書 ${d.number} の入金 ${p.amount.toLocaleString('ja-JP')}円（${p.paid_on}）を削除`);
      return fullDoc(d.id);
    });
  });
}

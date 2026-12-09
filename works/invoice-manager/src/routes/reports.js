import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { v, bad, HttpError, paging, likeParam, toCsv, rawResponse } from '../http.js';
import { today, displayStatus, STATUS, fiscalPeriod, fiscalYearOf } from '../../public/js/calc.js';
import { annualReport, freeeRows, FREEE_HEADER, mfRows, MF_HEADER } from '../accounting.js';
import { backupFiles, runBackup } from '../backup.js';

const pad = (n) => String(n).padStart(2, '0');
const ym = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;

export default function reportRoutes(r, { db, backup }) {
  // ---------------- ダッシュボード ----------------
  r.get('/api/dashboard', () => {
    const t = today();
    const now = new Date();
    const thisMonth = ym(now);
    const lastMonth = ym(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    const start12 = `${ym(new Date(now.getFullYear(), now.getMonth() - 11, 1))}-01`;

    const billed = db.all(
      `SELECT substr(issue_date, 1, 7) AS m, SUM(total) AS total, COUNT(*) AS n
         FROM documents
        WHERE kind = 'invoice' AND status IN ('issued', 'paid') AND issue_date >= ?
        GROUP BY m`,
      start12,
    );
    const received = db.all(
      `SELECT substr(p.paid_on, 1, 7) AS m, SUM(p.amount) AS total
         FROM payments p WHERE p.paid_on >= ? GROUP BY m`,
      start12,
    );
    const months = [];
    for (let i = 11; i >= 0; i--) {
      const key = ym(new Date(now.getFullYear(), now.getMonth() - i, 1));
      months.push({
        month: key,
        billed: billed.find((b) => b.m === key)?.total || 0,
        received: received.find((b) => b.m === key)?.total || 0,
      });
    }
    const pick = (key) => months.find((m) => m.month === key) || { billed: 0, received: 0 };

    const outstanding = db.get(
      `SELECT COUNT(*) AS n, COALESCE(SUM(amount_due - paid_amount), 0) AS amount
         FROM documents WHERE kind = 'invoice' AND status = 'issued'`,
    );
    const overdue = db.get(
      `SELECT COUNT(*) AS n, COALESCE(SUM(amount_due - paid_amount), 0) AS amount
         FROM documents WHERE kind = 'invoice' AND status = 'issued' AND due_date < ?`,
      t,
    );
    const drafts = db.get("SELECT COUNT(*) AS n FROM documents WHERE kind = 'invoice' AND status = 'draft'").n;
    const recurringDrafts = db.get(
      "SELECT COUNT(*) AS n FROM documents WHERE kind = 'invoice' AND status = 'draft' AND recurring_id IS NOT NULL",
    ).n;
    const upcomingRecurring = db.all(
      `SELECT t.id, t.name, t.next_run, t.auto_issue, c.name AS client_name
         FROM recurring t JOIN clients c ON c.id = t.client_id
        WHERE t.active = 1 ORDER BY t.next_run, t.id LIMIT 5`,
    );
    const openQuotes = db.get(
      "SELECT COUNT(*) AS n, COALESCE(SUM(total), 0) AS amount FROM documents WHERE kind = 'quote' AND status IN ('draft', 'sent')",
    );

    const dueSoon = db
      .all(
        `SELECT id, kind, number, client_name, title, due_date, status, amount_due, paid_amount
           FROM documents WHERE kind = 'invoice' AND status = 'issued'
          ORDER BY due_date ASC, id ASC LIMIT 8`,
      )
      .map((d) => ({ ...d, display_status: displayStatus(d, t) }));

    const topClients = db.all(
      `SELECT client_id, client_name, SUM(amount_due - paid_amount) AS balance, COUNT(*) AS n
         FROM documents WHERE kind = 'invoice' AND status = 'issued'
        GROUP BY client_id ORDER BY balance DESC LIMIT 5`,
    );

    const activity = db.all(
      `SELECT a.id, a.action, a.entity, a.entity_id, a.summary, a.created_at, u.name AS user_name
         FROM audit_log a LEFT JOIN users u ON u.id = a.user_id
        WHERE a.action <> 'login'
        ORDER BY a.id DESC LIMIT 8`,
    );

    return {
      today: t,
      this_month: { month: thisMonth, ...pick(thisMonth) },
      last_month: { month: lastMonth, ...pick(lastMonth) },
      outstanding,
      overdue,
      drafts,
      recurring_drafts: recurringDrafts,
      upcoming_recurring: upcomingRecurring,
      open_quotes: openQuotes,
      months,
      due_soon: dueSoon,
      top_clients: topClients,
      activity,
    };
  });

  // ---------------- 入金の一覧 ----------------
  function paymentsQuery(q) {
    const where = ['1 = 1'];
    const params = [];
    if (q.get('from')) {
      where.push('p.paid_on >= ?');
      params.push(v.date(q.get('from'), '開始日'));
    }
    if (q.get('to')) {
      where.push('p.paid_on <= ?');
      params.push(v.date(q.get('to'), '終了日'));
    }
    if (q.get('client_id')) {
      where.push('d.client_id = ?');
      params.push(v.id(q.get('client_id')));
    }
    const text = (q.get('q') || '').trim();
    if (text) {
      const p = likeParam(text);
      where.push("(d.number LIKE ? ESCAPE '\\' OR d.client_name LIKE ? ESCAPE '\\' OR p.note LIKE ? ESCAPE '\\')");
      params.push(p, p, p);
    }
    return { w: where.join(' AND '), params };
  }

  const PAYMENT_SELECT = `SELECT p.id, p.paid_on, p.amount, p.method, p.note, p.created_at,
            d.id AS document_id, d.number, d.client_id, d.client_name, d.title, u.name AS created_by_name
       FROM payments p JOIN documents d ON d.id = p.document_id LEFT JOIN users u ON u.id = p.created_by`;

  r.get('/api/payments', (ctx) => {
    const { w, params } = paymentsQuery(ctx.query);
    const { page, per, offset } = paging(ctx.query);
    const agg = db.get(
      `SELECT COUNT(*) AS n, COALESCE(SUM(p.amount), 0) AS total FROM payments p JOIN documents d ON d.id = p.document_id WHERE ${w}`,
      ...params,
    );
    const rows = db.all(`${PAYMENT_SELECT} WHERE ${w} ORDER BY p.paid_on DESC, p.id DESC LIMIT ? OFFSET ?`, ...params, per, offset);
    return { rows, total: agg.n, sums: { amount: agg.total }, page, per };
  });

  // ---------------- CSV ----------------
  // 日本語のファイル名は filename* で渡し、古いブラウザ向けに英字の名前も付ける
  const csvResponse = (name, body, ascii) =>
    rawResponse(body, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(name)}`,
      'Cache-Control': 'no-store',
    });

  r.get('/api/export/documents.csv', (ctx) => {
    const q = ctx.query;
    const kind = q.get('kind') === 'quote' ? 'quote' : 'invoice';
    const where = ['kind = ?'];
    const params = [kind];
    if (q.get('from')) {
      where.push('issue_date >= ?');
      params.push(v.date(q.get('from'), '開始日'));
    }
    if (q.get('to')) {
      where.push('issue_date <= ?');
      params.push(v.date(q.get('to'), '終了日'));
    }
    if (q.get('client_id')) {
      where.push('client_id = ?');
      params.push(v.id(q.get('client_id')));
    }
    const t = today();
    const rows = db.all(`SELECT * FROM documents WHERE ${where.join(' AND ')} ORDER BY issue_date, number`, ...params);
    const header =
      kind === 'invoice'
        ? ['請求番号', '請求日', '支払期限', '取引先', '件名', '状態', '小計(税抜)', '消費税', '合計(税込)', '源泉徴収税', '請求額', '入金済', '残高']
        : ['見積番号', '見積日', '有効期限', '取引先', '件名', '状態', '小計(税抜)', '消費税', '合計(税込)'];
    const body = rows.map((d) => {
      const base = [d.number, d.issue_date, d.due_date || '', d.client_name, d.title, STATUS[displayStatus(d, t)]?.label || d.status, d.subtotal, d.tax, d.total];
      return kind === 'invoice'
        ? [...base, d.withholding, d.amount_due, d.paid_amount, d.status === 'issued' ? d.amount_due - d.paid_amount : 0]
        : base;
    });
    return csvResponse(`${kind === 'invoice' ? '請求書' : '見積書'}一覧_${t}.csv`, toCsv(header, body), `${kind}s_${t}.csv`);
  });

  r.get('/api/export/lines.csv', (ctx) => {
    const kind = ctx.query.get('kind') === 'quote' ? 'quote' : 'invoice';
    const rows = db.all(
      `SELECT d.number, d.issue_date, d.client_name, d.status, l.position, l.name, l.quantity, l.unit, l.unit_price, l.tax_rate, l.amount
         FROM document_lines l JOIN documents d ON d.id = l.document_id
        WHERE d.kind = ? ORDER BY d.issue_date, d.number, l.position`,
      kind,
    );
    const header = ['番号', '発行日', '取引先', '状態', '行', '品目', '数量', '単位', '単価', '税率(%)', '金額(税抜)'];
    const body = rows.map((x) => [x.number, x.issue_date, x.client_name, STATUS[x.status]?.label || x.status, x.position + 1, x.name, x.quantity, x.unit, x.unit_price, x.tax_rate, x.amount]);
    return csvResponse(`${kind === 'invoice' ? '請求書' : '見積書'}明細_${today()}.csv`, toCsv(header, body), `${kind}_lines_${today()}.csv`);
  });

  r.get('/api/export/payments.csv', (ctx) => {
    const { w, params } = paymentsQuery(ctx.query);
    const rows = db.all(`${PAYMENT_SELECT} WHERE ${w} ORDER BY p.paid_on, p.id`, ...params);
    const header = ['入金日', '金額', '方法', '請求番号', '取引先', '件名', 'メモ', '記録した人'];
    const body = rows.map((p) => [p.paid_on, p.amount, p.method, p.number, p.client_name, p.title, p.note, p.created_by_name || '']);
    return csvResponse(`入金一覧_${today()}.csv`, toCsv(header, body), `payments_${today()}.csv`);
  });

  // ---------------- 年間レポート（確定申告用） ----------------
  const yearOf = (q) => {
    const y = q.get('year');
    if (!y) return fiscalYearOf(today(), db.getSettings().fiscal_start_month);
    return v.int(y, '年', { min: 2000, max: 2100 });
  };
  /** 会計ソフト用CSVの期間（年度か、開始日・終了日） */
  const exportRange = (q) => {
    if (q.get('from') || q.get('to')) {
      const from = v.date(q.get('from'), '開始日', { required: true });
      const to = v.date(q.get('to'), '終了日', { required: true });
      if (from > to) throw bad('終了日は開始日以降にしてください', 'to');
      return { from, to, tag: `${from}_${to}` };
    }
    const p = fiscalPeriod(yearOf(q), db.getSettings().fiscal_start_month);
    return { from: p.from, to: p.to, tag: String(p.year) };
  };

  r.get('/api/reports/annual', (ctx) => annualReport(db, yearOf(ctx.query)));

  r.get('/api/export/annual.csv', (ctx) => {
    const rep = annualReport(db, yearOf(ctx.query));
    const y = rep.period.year;
    if (ctx.query.get('type') === 'clients') {
      const header = ['取引先', '請求件数', '売上(税抜)', '消費税', '合計(税込)', '源泉徴収税', '請求額', '入金額(期間内)'];
      const body = rep.clients.map((c) => [c.client_name, c.count, c.subtotal, c.tax, c.total, c.withholding, c.amount_due, c.received]);
      return csvResponse(`取引先別売上_${y}.csv`, toCsv(header, body), `sales_by_client_${y}.csv`);
    }
    const header = ['月', '請求件数', '売上(税抜)', '消費税', '合計(税込)', '源泉徴収税', '請求額', '入金額'];
    const body = rep.months.map((m) => [m.month, m.count, m.subtotal, m.tax, m.total, m.withholding, m.amount_due, m.received]);
    const t = rep.totals;
    body.push(['合計', t.count, t.subtotal, t.tax, t.total, t.withholding, t.amount_due, t.received]);
    return csvResponse(`月別売上_${y}.csv`, toCsv(header, body), `sales_by_month_${y}.csv`);
  });

  // freee会計「取引のインポート」用（UTF-8 BOM付き。公式サンプルと同じ列）
  r.get('/api/export/freee.csv', (ctx) => {
    const { from, to, tag } = exportRange(ctx.query);
    const withPayments = ctx.query.get('payments') === '1';
    if (withPayments && !db.getSettings().freee_wallet) {
      throw bad('入金も含める場合は、設定の「会計連携」で freee の口座名を入力してください');
    }
    const rows = freeeRows(db, { from, to, withPayments });
    db.audit(ctx.user.id, 'export', 'system', null, `freee用CSVを出力（${from}〜${to}）`);
    return csvResponse(`freee取引_${tag}.csv`, toCsv(FREEE_HEADER, rows), `freee_${tag}.csv`);
  });

  // マネーフォワード クラウド会計「仕訳帳のインポート」用
  r.get('/api/export/mf.csv', (ctx) => {
    const { from, to, tag } = exportRange(ctx.query);
    const rows = mfRows(db, { from, to });
    db.audit(ctx.user.id, 'export', 'system', null, `マネーフォワード用CSVを出力（${from}〜${to}）`);
    return csvResponse(`MF仕訳帳_${tag}.csv`, toCsv(MF_HEADER, rows), `mf_journal_${tag}.csv`);
  });

  // ---------------- 自動バックアップの一覧（管理者） ----------------
  r.get('/api/backups', () => ({ enabled: !!backup, dir: backup?.dir || null, keep: backup?.keep || 0, files: backup ? backupFiles(backup.dir, backup.prefix) : [] }), { admin: true });

  r.post(
    '/api/backups',
    (ctx) => {
      if (!backup) throw bad('自動バックアップが無効になっています');
      const name = runBackup(db, { ...backup, force: true, log: () => {} });
      db.audit(ctx.user.id, 'backup', 'system', null, `バックアップ ${name} を保存`);
      return { name };
    },
    { admin: true },
  );

  r.get(
    '/api/backups/:name',
    (ctx) => {
      const file = backup && backupFiles(backup.dir, backup.prefix).find((f) => f.name === ctx.params.name);
      if (!file) throw new HttpError(404, 'バックアップが見つかりません');
      db.audit(ctx.user.id, 'backup', 'system', null, `バックアップ ${file.name} をダウンロード`);
      return rawResponse(fs.readFileSync(path.join(backup.dir, file.name)), {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${file.name}"`,
        'Cache-Control': 'no-store',
      });
    },
    { admin: true },
  );

  // ---------------- 操作履歴（管理者） ----------------
  r.get(
    '/api/audit',
    (ctx) => {
      const { page, per, offset } = paging(ctx.query, { per: 50 });
      const total = db.get('SELECT COUNT(*) AS n FROM audit_log').n;
      const rows = db.all(
        `SELECT a.*, u.name AS user_name FROM audit_log a LEFT JOIN users u ON u.id = a.user_id
          ORDER BY a.id DESC LIMIT ? OFFSET ?`,
        per,
        offset,
      );
      return { rows, total, page, per };
    },
    { admin: true },
  );

  // ---------------- バックアップ（管理者） ----------------
  r.get(
    '/api/backup',
    (ctx) => {
      const tmp = path.join(os.tmpdir(), `invoice-backup-${crypto.randomBytes(6).toString('hex')}.db`);
      try {
        // 使用中でも一貫した状態を1ファイルに書き出せる
        db.exec(`VACUUM INTO '${tmp.replace(/'/g, "''")}'`);
        const buf = fs.readFileSync(tmp);
        db.audit(ctx.user.id, 'backup', 'system', null, 'バックアップをダウンロード');
        const name = `invoice-backup_${today()}.db`;
        return rawResponse(buf, {
          'Content-Type': 'application/octet-stream',
          'Content-Disposition': `attachment; filename="${name}"`,
          'Cache-Control': 'no-store',
        });
      } finally {
        fs.rmSync(tmp, { force: true });
      }
    },
    { admin: true },
  );
}

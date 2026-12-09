import { HttpError, bad, v } from '../http.js';
import { cleanLines } from './documents.js';
import { runRecurring } from '../recurring.js';
import {
  computeTotals, scheduleDate, nextRunDate, fillPlaceholders, today, displayStatus, ROUNDING, INTERVALS, RUN_DAYS,
} from '../../public/js/calc.js';

const NOW_SQL = "strftime('%Y-%m-%d %H:%M:%S','now','localtime')";
const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;

export default function recurringRoutes(r, { db }) {
  function input(b) {
    const interval = v.oneOf(Number(b.interval_months), '作成する間隔', INTERVALS.map(([n]) => n));
    const day = v.oneOf(Number(b.day_of_month), '作成日', RUN_DAYS.map(([n]) => n));
    if (!MONTH_RE.test(b.start_month || '')) throw bad('開始月を正しく入力してください', 'start_month');
    const end = b.end_month ? String(b.end_month) : null;
    if (end && !MONTH_RE.test(end)) throw bad('終了月を正しく入力してください', 'end_month');
    if (end && end < b.start_month) throw bad('終了月が開始月より前になっています', 'end_month');
    const client = db.get('SELECT id FROM clients WHERE id = ?', Number(b.client_id));
    if (!client) throw bad('取引先を選択してください', 'client_id');
    return {
      name: v.str(b.name, '定期請求の名前', { required: true, max: 100, field: 'name' }),
      client_id: client.id,
      title: v.str(b.title, '件名', { max: 200 }),
      lines: cleanLines(b.lines),
      notes: v.str(b.notes, '備考', { max: 2000 }),
      withholding_enabled: b.withholding_enabled ? 1 : 0,
      tax_rounding: v.oneOf(b.tax_rounding || db.getSettings().tax_rounding, '端数処理', Object.keys(ROUNDING)),
      interval_months: interval,
      day_of_month: day,
      next_run: scheduleDate(b.start_month, day),
      end_month: end,
      auto_issue: b.auto_issue ? 1 : 0,
    };
  }

  const amountOf = (t) => computeTotals(JSON.parse(t.lines), { rounding: t.tax_rounding, withholding: !!t.withholding_enabled });

  r.get('/api/recurring', () => {
    const rows = db.all(
      `SELECT t.*, c.name AS client_name,
              (SELECT COUNT(*) FROM documents d WHERE d.recurring_id = t.id) AS created_count,
              (SELECT MAX(issue_date) FROM documents d WHERE d.recurring_id = t.id) AS last_issue_date
         FROM recurring t JOIN clients c ON c.id = t.client_id
        ORDER BY t.active DESC, t.next_run, t.id`,
    );
    return rows.map((t) => {
      const a = amountOf(t);
      return { ...t, lines: undefined, total: a.total, amount_due: a.amount_due };
    });
  });

  r.get('/api/recurring/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    const t = db.get('SELECT t.*, c.name AS client_name FROM recurring t JOIN clients c ON c.id = t.client_id WHERE t.id = ?', id);
    if (!t) throw new HttpError(404, '定期請求が見つかりません');
    const td = today();
    const docs = db
      .all(
        `SELECT id, kind, number, issue_date, due_date, status, total, amount_due, paid_amount
           FROM documents WHERE recurring_id = ? ORDER BY issue_date DESC LIMIT 60`,
        id,
      )
      .map((d) => ({ ...d, display_status: displayStatus(d, td) }));
    // この先に作成される日（終了月まで、最大3回分）
    const upcoming = [];
    if (t.active) {
      let d = t.next_run;
      while (upcoming.length < 3 && (!t.end_month || d.slice(0, 7) <= t.end_month)) {
        upcoming.push({ date: d, title: fillPlaceholders(t.title, d) });
        d = nextRunDate(d, t.interval_months, t.day_of_month);
      }
    }
    const a = amountOf(t);
    return { ...t, lines: JSON.parse(t.lines), total: a.total, amount_due: a.amount_due, docs, upcoming };
  });

  r.post('/api/recurring', (ctx) => {
    const t = input(ctx.body);
    const id = db.tx(() => {
      const { lastInsertRowid } = db.run(
        `INSERT INTO recurring(name, client_id, title, lines, notes, withholding_enabled, tax_rounding, interval_months,
           day_of_month, next_run, end_month, auto_issue, created_by, updated_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        t.name, t.client_id, t.title, JSON.stringify(t.lines), t.notes, t.withholding_enabled, t.tax_rounding,
        t.interval_months, t.day_of_month, t.next_run, t.end_month, t.auto_issue, ctx.user.id, ctx.user.id,
      );
      db.audit(ctx.user.id, 'create', 'recurring', lastInsertRowid, `定期請求「${t.name}」を登録`);
      return Number(lastInsertRowid);
    });
    // 作成日が今日以前なら、その場で作る
    const created = runRecurring(db, { onlyId: id });
    return { id, created: created.length };
  });

  r.put('/api/recurring/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    const t = input(ctx.body);
    db.tx(() => {
      const res = db.run(
        `UPDATE recurring SET name = ?, client_id = ?, title = ?, lines = ?, notes = ?, withholding_enabled = ?, tax_rounding = ?,
                interval_months = ?, day_of_month = ?, next_run = ?, end_month = ?, auto_issue = ?, updated_by = ?, updated_at = ${NOW_SQL}
          WHERE id = ?`,
        t.name, t.client_id, t.title, JSON.stringify(t.lines), t.notes, t.withholding_enabled, t.tax_rounding,
        t.interval_months, t.day_of_month, t.next_run, t.end_month, t.auto_issue, ctx.user.id, id,
      );
      if (!res.changes) throw new HttpError(404, '定期請求が見つかりません');
      db.audit(ctx.user.id, 'update', 'recurring', id, `定期請求「${t.name}」を変更`);
    });
    const created = runRecurring(db, { onlyId: id });
    return { id, created: created.length };
  });

  r.post('/api/recurring/:id/active', (ctx) => {
    const id = v.id(ctx.params.id);
    const active = ctx.body.active ? 1 : 0;
    const t = db.get('SELECT * FROM recurring WHERE id = ?', id);
    if (!t) throw new HttpError(404, '定期請求が見つかりません');
    db.tx(() => {
      let next = t.next_run;
      // 止めていた間の分は作らない。再開するときは、今日以降の最初の作成日から
      if (active && next < today()) {
        while (next < today()) next = nextRunDate(next, t.interval_months, t.day_of_month);
      }
      db.run(`UPDATE recurring SET active = ?, next_run = ?, updated_by = ?, updated_at = ${NOW_SQL} WHERE id = ?`, active, next, ctx.user.id, id);
      db.audit(ctx.user.id, 'status', 'recurring', id, `定期請求「${t.name}」を${active ? '再開' : '停止'}`);
    });
    const created = active ? runRecurring(db, { onlyId: id }) : [];
    return { ok: true, created: created.length };
  });

  r.del('/api/recurring/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    return db.tx(() => {
      const t = db.get('SELECT name FROM recurring WHERE id = ?', id);
      if (!t) throw new HttpError(404, '定期請求が見つかりません');
      // 作成済みの請求書は残す（recurring_id は空になる）
      db.run('DELETE FROM recurring WHERE id = ?', id);
      db.audit(ctx.user.id, 'delete', 'recurring', id, `定期請求「${t.name}」を削除（作成済みの請求書は残ります）`);
      return { ok: true };
    });
  });
}

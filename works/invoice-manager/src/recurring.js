import { docService } from './routes/documents.js';
import { today, dueDateFor, nextRunDate, fillPlaceholders } from '../public/js/calc.js';

const NOW_SQL = "strftime('%Y-%m-%d %H:%M:%S','now','localtime')";
// サーバーを長く止めていても、1回で作るのは1件の定期請求につき24回分まで
const MAX_CATCH_UP = 24;

/**
 * 作成日が来た定期請求から請求書を作る。
 * サーバーを止めていた間の分も、起動したときにまとめて作る。
 * 同じ定期請求・同じ日付の請求書は作らない（二重作成の防止）。
 */
export function runRecurring(db, { todayISO = today(), onlyId = null, log = console.log } = {}) {
  const svc = docService(db);
  const due = db.all(
    `SELECT * FROM recurring WHERE active = 1 AND next_run <= ? ${onlyId ? 'AND id = ?' : ''} ORDER BY next_run, id`,
    ...(onlyId ? [todayISO, onlyId] : [todayISO]),
  );
  const created = [];
  for (const t of due) {
    try {
      db.tx(() => {
        const settings = db.getSettings();
        const client = db.get('SELECT payment_terms FROM clients WHERE id = ?', t.client_id);
        const lines = JSON.parse(t.lines);
        let next = t.next_run;
        let ended = false;
        for (let n = 0; next <= todayISO && n < MAX_CATCH_UP; n++) {
          if (t.end_month && next.slice(0, 7) > t.end_month) {
            ended = true;
            break;
          }
          if (!db.get('SELECT 1 FROM documents WHERE recurring_id = ? AND issue_date = ?', t.id, next)) {
            const input = {
              client_id: t.client_id,
              number: '',
              title: fillPlaceholders(t.title, next),
              issue_date: next,
              due_date: dueDateFor(next, client?.payment_terms || settings.default_due_rule),
              notes: fillPlaceholders(t.notes, next),
              tax_rounding: t.tax_rounding,
              withholding_enabled: t.withholding_enabled,
              lines: lines.map((l) => ({ ...l, name: fillPlaceholders(l.name, next) })),
            };
            const status = t.auto_issue ? 'issued' : 'draft';
            const { id, number } = svc.insertDoc(t.created_by, 'invoice', input, { status, recurringId: t.id });
            db.audit(null, 'create', 'invoice', id, `定期請求「${t.name}」から請求書 ${number} を自動作成（${t.auto_issue ? '発行済み' : '下書き'}）`);
            created.push({ id, number, recurring_id: t.id, issue_date: next });
          }
          next = nextRunDate(next, t.interval_months, t.day_of_month);
        }
        if (t.end_month && next.slice(0, 7) > t.end_month) ended = true;
        db.run(
          `UPDATE recurring SET next_run = ?, last_run_at = ${NOW_SQL}, active = CASE WHEN ? THEN 0 ELSE active END WHERE id = ?`,
          next,
          ended ? 1 : 0,
          t.id,
        );
        if (ended) db.audit(null, 'status', 'recurring', t.id, `定期請求「${t.name}」が終了月に達したため停止`);
      });
    } catch (e) {
      // 1件が失敗しても、ほかの定期請求は続ける
      console.error(`定期請求 ${t.id}「${t.name}」の自動作成に失敗しました`, e);
    }
  }
  if (created.length && log) log(`定期請求から請求書を ${created.length} 件作成しました: ${created.map((c) => c.number).join(', ')}`);
  return created;
}

/** 起動時と10分ごとに確認する */
export function startRecurringTimer(db) {
  const tick = () => runRecurring(db);
  setImmediate(tick);
  const timer = setInterval(tick, 10 * 60 * 1000);
  timer.unref();
  return timer;
}

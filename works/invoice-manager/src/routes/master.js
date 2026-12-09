import { HttpError, bad, v, paging, likeParam } from '../http.js';
import { hashPassword, passwordProblem } from '../auth.js';
import { ROUNDING, DUE_RULES, TAX_RATES } from '../../public/js/calc.js';

const ROLES = ['admin', 'staff', 'viewer'];
const RATE_VALUES = TAX_RATES.map((t) => t.rate);
const dueRuleOk = (s) => s in DUE_RULES || /^days:\d{1,3}$/.test(s);
const NOW_SQL = "strftime('%Y-%m-%d %H:%M:%S','now','localtime')";

export default function masterRoutes(r, { db }) {
  // ---------------- 自社情報・設定 ----------------
  r.get('/api/settings', () => db.getSettings());

  r.put(
    '/api/settings',
    (ctx) => {
      const b = ctx.body;
      const s = {
        company_name: v.str(b.company_name, '会社名・屋号', { max: 120 }),
        representative: v.str(b.representative, '代表者・担当者', { max: 60 }),
        registration_number: v.str(b.registration_number, '登録番号', { max: 14 }).toUpperCase(),
        postal_code: v.str(b.postal_code, '郵便番号', { max: 10 }),
        address: v.str(b.address, '住所', { max: 300 }),
        phone: v.str(b.phone, '電話番号', { max: 30 }),
        email: v.email(b.email, 'メールアドレス', { required: false }),
        bank_info: v.str(b.bank_info, '振込先', { max: 500 }),
        invoice_prefix: v.str(b.invoice_prefix, '請求書番号の接頭辞', { max: 10, required: true }),
        quote_prefix: v.str(b.quote_prefix, '見積書番号の接頭辞', { max: 10, required: true }),
        default_due_rule: v.str(b.default_due_rule, '支払期限', { max: 20, required: true }),
        quote_valid_days: v.int(b.quote_valid_days, '見積の有効日数', { min: 1, max: 365 }),
        tax_rounding: v.oneOf(b.tax_rounding, '端数処理', Object.keys(ROUNDING)),
        default_tax_rate: v.oneOf(Number(b.default_tax_rate), '標準の税率', RATE_VALUES),
        invoice_notes: v.str(b.invoice_notes, '請求書の備考', { max: 1000 }),
        quote_notes: v.str(b.quote_notes, '見積書の備考', { max: 1000 }),
      };
      if (s.registration_number && !/^T\d{13}$/.test(s.registration_number)) {
        throw bad('登録番号は「T」＋13桁の数字で入力してください', 'registration_number');
      }
      if (!/^[A-Za-z0-9-]+$/.test(s.invoice_prefix) || !/^[A-Za-z0-9-]+$/.test(s.quote_prefix)) {
        throw bad('番号の接頭辞には英数字とハイフンのみ使用できます');
      }
      if (!dueRuleOk(s.default_due_rule)) throw bad('支払期限の設定が正しくありません');
      db.tx(() => {
        db.setSettings(s);
        db.audit(ctx.user.id, 'update', 'settings', null, '自社情報・設定を変更');
      });
      return db.getSettings();
    },
    { admin: true },
  );

  // 会計ソフト連携の設定（自社情報とは別に保存する）
  r.put(
    '/api/settings/accounting',
    (ctx) => {
      const b = ctx.body;
      const acct = (val, label) => v.str(val, label, { max: 30, required: true });
      const s = {
        business_type: v.oneOf(b.business_type, '事業の形態', ['individual', 'corporate']),
        fiscal_start_month: v.int(b.fiscal_start_month, '会計年度の開始月', { min: 1, max: 12 }),
        acct_sales: acct(b.acct_sales, '売上の勘定科目'),
        acct_receivable: acct(b.acct_receivable, '売掛金の勘定科目'),
        acct_withholding: acct(b.acct_withholding, '源泉徴収税の勘定科目'),
        acct_bank: acct(b.acct_bank, '入金先の勘定科目'),
        freee_wallet: v.str(b.freee_wallet, 'freeeの口座名', { max: 60 }),
      };
      db.tx(() => {
        db.setSettings(s);
        db.audit(ctx.user.id, 'update', 'settings', null, '会計連携の設定を変更');
      });
      return db.getSettings();
    },
    { admin: true },
  );

  // ---------------- ユーザー（管理者のみ） ----------------
  r.get(
    '/api/users',
    () =>
      db.all('SELECT id, email, name, role, active, created_at, last_login_at FROM users ORDER BY active DESC, id'),
    { admin: true },
  );

  r.post(
    '/api/users',
    async (ctx) => {
      const b = ctx.body;
      const name = v.str(b.name, '氏名', { required: true, max: 60 });
      const email = v.email(b.email);
      const role = v.oneOf(b.role, '権限', ROLES);
      const problem = passwordProblem(b.password);
      if (problem) throw bad(problem, 'password');
      if (db.get('SELECT 1 FROM users WHERE email = ?', email)) throw bad('そのメールアドレスはすでに登録されています', 'email');
      const hash = await hashPassword(b.password);
      const id = db.tx(() => {
        const { lastInsertRowid } = db.run(
          'INSERT INTO users(email, name, password_hash, role) VALUES (?, ?, ?, ?)',
          email,
          name,
          hash,
          role,
        );
        db.audit(ctx.user.id, 'create', 'user', lastInsertRowid, `ユーザー「${name}」を追加`);
        return Number(lastInsertRowid);
      });
      return { id };
    },
    { admin: true },
  );

  r.put(
    '/api/users/:id',
    async (ctx) => {
      const id = v.id(ctx.params.id);
      const u = db.get('SELECT * FROM users WHERE id = ?', id);
      if (!u) throw new HttpError(404, 'ユーザーが見つかりません');
      const b = ctx.body;
      const name = v.str(b.name ?? u.name, '氏名', { required: true, max: 60 });
      const role = v.oneOf(b.role ?? u.role, '権限', ROLES);
      const active = b.active == null ? u.active : b.active ? 1 : 0;
      let hash = null;
      if (b.password) {
        const problem = passwordProblem(b.password);
        if (problem) throw bad(problem, 'password');
        hash = await hashPassword(b.password);
      }
      db.tx(() => {
        if (u.role === 'admin' && (role !== 'admin' || !active)) {
          const admins = db.get("SELECT COUNT(*) AS n FROM users WHERE role = 'admin' AND active = 1").n;
          if (admins <= 1) throw bad('有効な管理者がいなくなるため変更できません');
        }
        db.run('UPDATE users SET name = ?, role = ?, active = ? WHERE id = ?', name, role, active, id);
        if (hash) db.run('UPDATE users SET password_hash = ? WHERE id = ?', hash, id);
        // 止めた人・パスワードを変えた人・権限を変えた人は、ログインし直してもらう
        if (hash || !active || role !== u.role) db.run('DELETE FROM sessions WHERE user_id = ?', id);
        const changes = [];
        if (name !== u.name) changes.push('名前');
        if (role !== u.role) changes.push('権限');
        if (active !== u.active) changes.push(active ? '有効化' : '停止');
        if (hash) changes.push('パスワード再設定');
        db.audit(ctx.user.id, 'update', 'user', id, `ユーザー「${name}」を変更（${changes.join('・') || '変更なし'}）`);
      });
      return { ok: true };
    },
    { admin: true },
  );

  // ---------------- 取引先 ----------------
  function clientInput(b) {
    const terms = v.str(b.payment_terms, '支払条件', { max: 20 });
    if (terms && !dueRuleOk(terms)) throw bad('支払条件が正しくありません', 'payment_terms');
    return {
      name: v.str(b.name, '取引先名', { required: true, max: 120, field: 'name' }),
      kana: v.str(b.kana, 'ふりがな', { max: 120 }),
      honorific: v.oneOf(b.honorific || '御中', '敬称', ['御中', '様', '']),
      department: v.str(b.department, '部署', { max: 120 }),
      contact_name: v.str(b.contact_name, '担当者', { max: 60 }),
      email: v.email(b.email, 'メールアドレス', { required: false }),
      phone: v.str(b.phone, '電話番号', { max: 30 }),
      postal_code: v.str(b.postal_code, '郵便番号', { max: 10 }),
      address: v.str(b.address, '住所', { max: 300 }),
      payment_terms: terms,
      note: v.str(b.note, 'メモ', { max: 1000 }),
      archived: b.archived ? 1 : 0,
    };
  }

  r.get('/api/clients', (ctx) => {
    const q = ctx.query.get('q')?.trim() || '';
    const archived = ctx.query.get('archived') === '1' ? 1 : 0;
    const where = ['c.archived = ?'];
    const params = [archived];
    if (q) {
      where.push("(c.name LIKE ? ESCAPE '\\' OR c.kana LIKE ? ESCAPE '\\' OR c.contact_name LIKE ? ESCAPE '\\')");
      const p = likeParam(q);
      params.push(p, p, p);
    }
    const { page, per, offset } = paging(ctx.query, { per: 100, maxPer: 1000 });
    const total = db.get(`SELECT COUNT(*) AS n FROM clients c WHERE ${where.join(' AND ')}`, ...params).n;
    const rows = db.all(
      `SELECT c.*,
              COALESCE(s.invoice_count, 0) AS invoice_count,
              COALESCE(s.balance, 0) AS balance,
              s.last_issue_date
         FROM clients c
         LEFT JOIN (
           SELECT client_id,
                  COUNT(*) AS invoice_count,
                  SUM(CASE WHEN status = 'issued' THEN amount_due - paid_amount ELSE 0 END) AS balance,
                  MAX(issue_date) AS last_issue_date
             FROM documents
            WHERE kind = 'invoice' AND status <> 'void'
            GROUP BY client_id
         ) s ON s.client_id = c.id
        WHERE ${where.join(' AND ')}
        ORDER BY CASE WHEN c.kana = '' THEN c.name ELSE c.kana END COLLATE NOCASE, c.id
        LIMIT ? OFFSET ?`,
      ...params,
      per,
      offset,
    );
    return { rows, total, page, per };
  });

  r.get('/api/clients/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    const c = db.get('SELECT * FROM clients WHERE id = ?', id);
    if (!c) throw new HttpError(404, '取引先が見つかりません');
    const stats = db.get(
      `SELECT COUNT(*) AS invoice_count,
              COALESCE(SUM(total), 0) AS billed_total,
              COALESCE(SUM(CASE WHEN status = 'issued' THEN amount_due - paid_amount ELSE 0 END), 0) AS balance,
              COALESCE(SUM(paid_amount), 0) AS paid_total
         FROM documents WHERE client_id = ? AND kind = 'invoice' AND status NOT IN ('void', 'draft')`,
      id,
    );
    return { ...c, stats };
  });

  r.post('/api/clients', (ctx) => {
    const c = clientInput(ctx.body);
    return db.tx(() => {
      const { lastInsertRowid } = db.run(
        `INSERT INTO clients(name, kana, honorific, department, contact_name, email, phone, postal_code, address, payment_terms, note)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        c.name, c.kana, c.honorific, c.department, c.contact_name, c.email, c.phone, c.postal_code, c.address, c.payment_terms, c.note,
      );
      db.audit(ctx.user.id, 'create', 'client', lastInsertRowid, `取引先「${c.name}」を追加`);
      return db.get('SELECT * FROM clients WHERE id = ?', lastInsertRowid);
    });
  });

  r.put('/api/clients/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    const c = clientInput(ctx.body);
    return db.tx(() => {
      const res = db.run(
        `UPDATE clients SET name = ?, kana = ?, honorific = ?, department = ?, contact_name = ?, email = ?, phone = ?,
                postal_code = ?, address = ?, payment_terms = ?, note = ?, archived = ?, updated_at = ${NOW_SQL}
          WHERE id = ?`,
        c.name, c.kana, c.honorific, c.department, c.contact_name, c.email, c.phone, c.postal_code, c.address, c.payment_terms, c.note, c.archived, id,
      );
      if (!res.changes) throw new HttpError(404, '取引先が見つかりません');
      db.audit(ctx.user.id, 'update', 'client', id, `取引先「${c.name}」を変更`);
      return db.get('SELECT * FROM clients WHERE id = ?', id);
    });
  });

  r.del('/api/clients/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    return db.tx(() => {
      const c = db.get('SELECT name FROM clients WHERE id = ?', id);
      if (!c) throw new HttpError(404, '取引先が見つかりません');
      if (db.get('SELECT 1 FROM documents WHERE client_id = ? LIMIT 1', id)) {
        throw new HttpError(409, 'この取引先には請求書・見積書があるため削除できません。利用停止にしてください');
      }
      if (db.get('SELECT 1 FROM recurring WHERE client_id = ? LIMIT 1', id)) {
        throw new HttpError(409, 'この取引先の定期請求があるため削除できません。先に定期請求を削除してください');
      }
      db.run('DELETE FROM clients WHERE id = ?', id);
      db.audit(ctx.user.id, 'delete', 'client', id, `取引先「${c.name}」を削除`);
      return { ok: true };
    });
  });

  // ---------------- 品目 ----------------
  function itemInput(b) {
    return {
      name: v.str(b.name, '品目名', { required: true, max: 200, field: 'name' }),
      unit: v.str(b.unit, '単位', { max: 10 }),
      unit_price: v.int(b.unit_price ?? 0, '単価', { min: -1e10, max: 1e10, field: 'unit_price' }),
      tax_rate: v.oneOf(Number(b.tax_rate), '税率', RATE_VALUES),
      note: v.str(b.note, 'メモ', { max: 500 }),
      category: v.str(b.category, '分類', { max: 40 }),
      archived: b.archived ? 1 : 0,
    };
  }

  r.get('/api/items', (ctx) => {
    const all = ctx.query.get('all') === '1';
    const where = all ? '' : 'WHERE i.archived = 0';
    if (ctx.query.get('stats') !== '1') {
      return db.all(`SELECT i.* FROM items i ${where} ORDER BY i.archived, i.name COLLATE NOCASE`);
    }
    // 品目一覧の画面用: 明細で使われた回数と最後に使った日（取消の書類は数えない）
    return db.all(
      `WITH used AS (
         SELECT l.name, COUNT(*) AS n, MAX(d.issue_date) AS last
           FROM document_lines l JOIN documents d ON d.id = l.document_id
          WHERE d.status <> 'void' AND l.name IN (SELECT name FROM items)
          GROUP BY l.name)
       SELECT i.*, COALESCE(u.n, 0) AS use_count, u.last AS last_used
         FROM items i LEFT JOIN used u ON u.name = i.name ${where}
        ORDER BY i.archived, i.name COLLATE NOCASE`,
    );
  });

  r.post('/api/items', (ctx) => {
    const it = itemInput(ctx.body);
    return db.tx(() => {
      const { lastInsertRowid } = db.run(
        'INSERT INTO items(name, unit, unit_price, tax_rate, note, category) VALUES (?, ?, ?, ?, ?, ?)',
        it.name, it.unit, it.unit_price, it.tax_rate, it.note, it.category,
      );
      db.audit(ctx.user.id, 'create', 'item', lastInsertRowid, `品目「${it.name}」を追加`);
      return db.get('SELECT * FROM items WHERE id = ?', lastInsertRowid);
    });
  });

  r.put('/api/items/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    const it = itemInput(ctx.body);
    return db.tx(() => {
      const res = db.run(
        `UPDATE items SET name = ?, unit = ?, unit_price = ?, tax_rate = ?, note = ?, category = ?, archived = ?, updated_at = ${NOW_SQL} WHERE id = ?`,
        it.name, it.unit, it.unit_price, it.tax_rate, it.note, it.category, it.archived, id,
      );
      if (!res.changes) throw new HttpError(404, '品目が見つかりません');
      db.audit(ctx.user.id, 'update', 'item', id, `品目「${it.name}」を変更`);
      return db.get('SELECT * FROM items WHERE id = ?', id);
    });
  });

  r.del('/api/items/:id', (ctx) => {
    const id = v.id(ctx.params.id);
    return db.tx(() => {
      const it = db.get('SELECT name FROM items WHERE id = ?', id);
      if (!it) throw new HttpError(404, '品目が見つかりません');
      // 請求書の明細は文字で写して持っているので、品目を消しても過去の書類は変わらない
      db.run('DELETE FROM items WHERE id = ?', id);
      db.audit(ctx.user.id, 'delete', 'item', id, `品目「${it.name}」を削除`);
      return { ok: true };
    });
  });
}

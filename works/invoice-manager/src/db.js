import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const NOW = "(strftime('%Y-%m-%d %H:%M:%S','now','localtime'))";

// 番号順に1回ずつ流す。あとから列を足すときは配列の末尾に追加する。
const MIGRATIONS = [
  `
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    name TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin','staff','viewer')),
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT ${NOW},
    last_login_at TEXT
  );

  CREATE TABLE sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    csrf TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE INDEX idx_sessions_user ON sessions(user_id);

  CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE clients (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    kana TEXT NOT NULL DEFAULT '',
    honorific TEXT NOT NULL DEFAULT '御中',
    contact_name TEXT NOT NULL DEFAULT '',
    department TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    postal_code TEXT NOT NULL DEFAULT '',
    address TEXT NOT NULL DEFAULT '',
    payment_terms TEXT NOT NULL DEFAULT '',
    note TEXT NOT NULL DEFAULT '',
    archived INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT ${NOW},
    updated_at TEXT NOT NULL DEFAULT ${NOW}
  );
  CREATE INDEX idx_clients_list ON clients(archived, kana, name);

  CREATE TABLE items (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    unit TEXT NOT NULL DEFAULT '',
    unit_price INTEGER NOT NULL DEFAULT 0,
    tax_rate INTEGER NOT NULL DEFAULT 10,
    note TEXT NOT NULL DEFAULT '',
    archived INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT ${NOW},
    updated_at TEXT NOT NULL DEFAULT ${NOW}
  );

  CREATE TABLE documents (
    id INTEGER PRIMARY KEY,
    kind TEXT NOT NULL CHECK (kind IN ('invoice','quote')),
    number TEXT NOT NULL,
    client_id INTEGER NOT NULL REFERENCES clients(id),
    client_name TEXT NOT NULL,
    client_snapshot TEXT NOT NULL,
    issuer_snapshot TEXT NOT NULL,
    title TEXT NOT NULL DEFAULT '',
    issue_date TEXT NOT NULL,
    due_date TEXT,
    status TEXT NOT NULL,
    tax_rounding TEXT NOT NULL DEFAULT 'floor',
    withholding_enabled INTEGER NOT NULL DEFAULT 0,
    subtotal INTEGER NOT NULL DEFAULT 0,
    tax INTEGER NOT NULL DEFAULT 0,
    total INTEGER NOT NULL DEFAULT 0,
    withholding INTEGER NOT NULL DEFAULT 0,
    amount_due INTEGER NOT NULL DEFAULT 0,
    paid_amount INTEGER NOT NULL DEFAULT 0,
    tax_breakdown TEXT NOT NULL DEFAULT '[]',
    notes TEXT NOT NULL DEFAULT '',
    source_id INTEGER REFERENCES documents(id) ON DELETE SET NULL,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT ${NOW},
    updated_at TEXT NOT NULL DEFAULT ${NOW},
    issued_at TEXT,
    UNIQUE (kind, number)
  );
  CREATE INDEX idx_docs_kind_date ON documents(kind, issue_date DESC, id DESC);
  CREATE INDEX idx_docs_kind_status_due ON documents(kind, status, due_date);
  CREATE INDEX idx_docs_client ON documents(client_id, kind, issue_date DESC);
  CREATE INDEX idx_docs_source ON documents(source_id);

  CREATE TABLE document_lines (
    id INTEGER PRIMARY KEY,
    document_id INTEGER NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    name TEXT NOT NULL,
    quantity REAL NOT NULL,
    unit TEXT NOT NULL DEFAULT '',
    unit_price INTEGER NOT NULL,
    tax_rate INTEGER NOT NULL,
    amount INTEGER NOT NULL
  );
  CREATE INDEX idx_lines_doc ON document_lines(document_id, position);

  CREATE TABLE payments (
    id INTEGER PRIMARY KEY,
    document_id INTEGER NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
    paid_on TEXT NOT NULL,
    amount INTEGER NOT NULL,
    method TEXT NOT NULL DEFAULT '銀行振込',
    note TEXT NOT NULL DEFAULT '',
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT ${NOW}
  );
  CREATE INDEX idx_payments_date ON payments(paid_on DESC, id DESC);
  CREATE INDEX idx_payments_doc ON payments(document_id);

  CREATE TABLE audit_log (
    id INTEGER PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity TEXT NOT NULL,
    entity_id INTEGER,
    summary TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT ${NOW}
  );
  `,
  // 2: 定期請求（毎月などの決まった日に請求書を自動で作成する）
  `
  CREATE TABLE recurring (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    client_id INTEGER NOT NULL REFERENCES clients(id),
    title TEXT NOT NULL DEFAULT '',
    lines TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    withholding_enabled INTEGER NOT NULL DEFAULT 0,
    tax_rounding TEXT NOT NULL DEFAULT 'floor',
    interval_months INTEGER NOT NULL DEFAULT 1,
    day_of_month INTEGER NOT NULL DEFAULT 1,
    next_run TEXT NOT NULL,
    end_month TEXT,
    auto_issue INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    last_run_at TEXT,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT ${NOW},
    updated_at TEXT NOT NULL DEFAULT ${NOW}
  );
  CREATE INDEX idx_recurring_due ON recurring(active, next_run);
  ALTER TABLE documents ADD COLUMN recurring_id INTEGER REFERENCES recurring(id) ON DELETE SET NULL;
  -- 同じ定期請求から同じ日の請求書を二重に作らない
  CREATE UNIQUE INDEX idx_docs_recurring ON documents(recurring_id, issue_date) WHERE recurring_id IS NOT NULL;
  `,
  // 3: ユーザーごとの画面の設定（状態を変更する前の確認など）
  `
  ALTER TABLE users ADD COLUMN prefs TEXT NOT NULL DEFAULT '{}';
  `,
  // 4: 品目の分類（品目が増えても探せるように）
  `
  ALTER TABLE items ADD COLUMN category TEXT NOT NULL DEFAULT '';
  CREATE INDEX idx_lines_name ON document_lines(name);
  `,
];

export const DEFAULT_SETTINGS = {
  company_name: '',
  representative: '',
  registration_number: '',
  postal_code: '',
  address: '',
  phone: '',
  email: '',
  bank_info: '',
  invoice_prefix: 'INV',
  quote_prefix: 'EST',
  default_due_rule: 'next_month_end',
  quote_valid_days: 30,
  tax_rounding: 'floor',
  default_tax_rate: 10,
  invoice_notes: '',
  quote_notes: '',
  // 会計ソフト連携・確定申告
  business_type: 'individual', // individual（個人事業主）/ corporate（法人）
  fiscal_start_month: 1, // 会計年度の開始月（個人事業主は1月）
  acct_sales: '売上高',
  acct_receivable: '売掛金',
  acct_withholding: '事業主貸', // 法人は「仮払税金」が一般的
  acct_bank: '普通預金',
  freee_wallet: '', // freee に登録している入金先の口座名（空欄なら未決済で出力）
};

export function openDb(file) {
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    PRAGMA temp_store = MEMORY;
    PRAGMA cache_size = -16000;
  `);
  migrate(db);
  return wrap(db);
}

function migrate(db) {
  const { user_version: current } = db.prepare('PRAGMA user_version').get();
  for (let v = current; v < MIGRATIONS.length; v++) {
    db.exec('BEGIN');
    try {
      db.exec(MIGRATIONS[v]);
      db.exec(`PRAGMA user_version = ${v + 1}`);
      db.exec('COMMIT');
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
  }
}

/** 準備済みの文をためておき、同じSQLは使い回す（速さのため） */
function wrap(raw) {
  const cache = new Map();
  const stmt = (sql) => {
    let s = cache.get(sql);
    if (!s) {
      s = raw.prepare(sql);
      cache.set(sql, s);
    }
    return s;
  };
  let depth = 0;
  return {
    raw,
    get: (sql, ...p) => stmt(sql).get(...p),
    all: (sql, ...p) => stmt(sql).all(...p),
    run: (sql, ...p) => stmt(sql).run(...p),
    exec: (sql) => raw.exec(sql),
    /** 入れ子にしても外側の1回だけが本当のトランザクションになる */
    tx(fn) {
      if (depth > 0) return fn();
      depth++;
      raw.exec('BEGIN IMMEDIATE');
      try {
        const out = fn();
        raw.exec('COMMIT');
        return out;
      } catch (e) {
        raw.exec('ROLLBACK');
        throw e;
      } finally {
        depth--;
      }
    },
    getSettings() {
      const rows = stmt('SELECT key, value FROM settings').all();
      const out = { ...DEFAULT_SETTINGS };
      for (const r of rows) {
        try {
          out[r.key] = JSON.parse(r.value);
        } catch {
          out[r.key] = r.value;
        }
      }
      return out;
    },
    setSettings(patch) {
      const s = stmt('INSERT INTO settings(key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
      for (const [k, v] of Object.entries(patch)) s.run(k, JSON.stringify(v));
    },
    audit(userId, action, entity, entityId, summary = '') {
      stmt('INSERT INTO audit_log(user_id, action, entity, entity_id, summary) VALUES (?, ?, ?, ?, ?)').run(
        userId ?? null,
        action,
        entity,
        entityId ?? null,
        summary,
      );
    },
  };
}

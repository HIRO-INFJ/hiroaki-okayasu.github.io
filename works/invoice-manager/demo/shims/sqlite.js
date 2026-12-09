// node:sqlite の DatabaseSync を、ブラウザの sql.js（WebAssembly 版 SQLite）で置き換える。
// src/db.js が使う prepare().get/all/run と exec だけを用意する。
// 先に globalThis.__SQL（initSqlJs の結果）を入れておくこと。保存してあったデータは globalThis.__DEMO_BYTES から読む

const norm = (params) => params.map((p) => (p === undefined ? null : typeof p === 'boolean' ? Number(p) : p));

export class DatabaseSync {
  #db;
  #gen = 0; // export() で sql.js の準備済みの文が捨てられるので、そのたびに数える

  constructor() {
    const SQL = globalThis.__SQL;
    if (!SQL) throw new Error('sql.js が読み込まれていません');
    const bytes = globalThis.__DEMO_BYTES;
    globalThis.__DEMO_BYTES = null;
    this.#db = bytes ? new SQL.Database(bytes) : new SQL.Database();
  }

  exec(sql) {
    this.#db.exec(sql);
  }

  prepare(sql) {
    const self = this;
    let stmt = null;
    let gen = -1;
    const ready = (params) => {
      if (!stmt || gen !== self.#gen) {
        stmt = self.#db.prepare(sql);
        gen = self.#gen;
      }
      stmt.bind(norm(params));
      return stmt;
    };
    return {
      get(...p) {
        const s = ready(p);
        try {
          return s.step() ? s.getAsObject() : undefined;
        } finally {
          s.reset();
        }
      },
      all(...p) {
        const s = ready(p);
        const rows = [];
        try {
          while (s.step()) rows.push(s.getAsObject());
        } finally {
          s.reset();
        }
        return rows;
      },
      run(...p) {
        const s = ready(p);
        try {
          s.step();
        } finally {
          s.reset();
        }
        const changes = self.#db.getRowsModified();
        const r = self.#db.exec('SELECT last_insert_rowid() AS id');
        return { changes, lastInsertRowid: r[0]?.values[0][0] ?? 0 };
      },
    };
  }

  /** いまの中身をバイト列で取り出す（ブラウザに保存するため） */
  export() {
    const bytes = this.#db.export();
    this.#gen++;
    // export() で閉じて開き直されると PRAGMA が既定に戻るので、もう一度かける
    this.#db.exec('PRAGMA foreign_keys = ON');
    return bytes;
  }

  close() {
    this.#db.close();
  }
}

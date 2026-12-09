// 自動バックアップ: 1日1回、データファイルの複製をバックアップ用フォルダに保存し、古いものから削除する
import fs from 'node:fs';
import path from 'node:path';
import { today } from '../public/js/calc.js';

const CHECK_EVERY = 60 * 60 * 1000; // 1時間ごとに「今日の分があるか」を確認する

export function backupFiles(dir, prefix) {
  if (!dir || !fs.existsSync(dir)) return [];
  const re = new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-\\d{4}-\\d{2}-\\d{2}\\.db$`);
  return fs
    .readdirSync(dir)
    .filter((f) => re.test(f))
    .sort()
    .reverse()
    .map((name) => {
      const st = fs.statSync(path.join(dir, name));
      return { name, size: st.size, created_at: st.mtime.toISOString() };
    });
}

export function runBackup(db, { dir, prefix, keep = 30, force = false, log = console.log }) {
  fs.mkdirSync(dir, { recursive: true });
  const name = `${prefix}-${today()}.db`;
  const file = path.join(dir, name);
  if (fs.existsSync(file) && !force) return null;
  const tmp = `${file}.tmp`;
  fs.rmSync(tmp, { force: true });
  // 使用中でも一貫した状態を書き出せる
  db.exec(`VACUUM INTO '${tmp.replace(/'/g, "''")}'`);
  fs.renameSync(tmp, file);
  for (const old of backupFiles(dir, prefix).slice(keep)) fs.rmSync(path.join(dir, old.name), { force: true });
  log(`[バックアップ] ${name} を保存しました`);
  return name;
}

export function startBackupTimer(db, opts) {
  const tick = () => {
    try {
      runBackup(db, opts);
    } catch (e) {
      console.error('[バックアップ] 保存できませんでした:', e.message);
    }
  };
  setImmediate(tick);
  setInterval(tick, CHECK_EVERY).unref();
}

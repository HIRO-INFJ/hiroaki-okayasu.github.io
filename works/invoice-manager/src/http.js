import zlib from 'node:zlib';
import { isValidDate } from '../public/js/calc.js';

export class HttpError extends Error {
  constructor(status, message, extra = {}) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}

export const bad = (msg, field) => new HttpError(400, msg, field ? { field } : {});

const COMPRESSIBLE = /^(text\/|application\/(json|javascript)|image\/svg)/;

export function send(req, res, status, body, headers = {}) {
  let buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
  const type = headers['Content-Type'] || '';
  if (
    buf.length > 1024 &&
    COMPRESSIBLE.test(type) &&
    /\bgzip\b/.test(req.headers['accept-encoding'] || '')
  ) {
    buf = zlib.gzipSync(buf, { level: 6 });
    headers['Content-Encoding'] = 'gzip';
    headers['Vary'] = 'Accept-Encoding';
  }
  res.writeHead(status, { ...headers, 'Content-Length': buf.length });
  res.end(req.method === 'HEAD' ? undefined : buf);
}

export function sendJson(req, res, status, data, headers = {}) {
  send(req, res, status, JSON.stringify(data), {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  });
}

export function readBody(req, limit = 1_000_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(new HttpError(413, 'データが大きすぎます'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(bad('送信データを読み取れませんでした'));
      }
    });
    req.on('error', reject);
  });
}

export function parseCookies(header = '') {
  const out = {};
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

export function securityHeaders(res) {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
}

// ---- 入力のチェック（画面の項目名で、何が悪いかを返す） ----

export const v = {
  str(val, label, { max = 200, required = false, field } = {}) {
    const s = val == null ? '' : String(val).trim();
    if (required && !s) throw bad(`${label}を入力してください`, field);
    if (s.length > max) throw bad(`${label}は${max}文字以内にしてください`, field);
    return s;
  },
  int(val, label, { min = -1e12, max = 1e12, field } = {}) {
    const n = typeof val === 'string' ? Number(val.replace(/[,，\s]/g, '')) : Number(val);
    if (!Number.isFinite(n) || !Number.isInteger(n)) throw bad(`${label}は整数で入力してください`, field);
    if (n < min || n > max) throw bad(`${label}の値が範囲外です`, field);
    return n;
  },
  num(val, label, { min = -1e9, max = 1e9, field } = {}) {
    const n = typeof val === 'string' ? Number(val.replace(/[,，\s]/g, '')) : Number(val);
    if (!Number.isFinite(n)) throw bad(`${label}は数字で入力してください`, field);
    if (n < min || n > max) throw bad(`${label}の値が範囲外です`, field);
    return Math.round(n * 1000) / 1000;
  },
  date(val, label, { required = true, field } = {}) {
    if (!val && !required) return null;
    if (!isValidDate(val)) throw bad(`${label}を正しい日付で入力してください`, field);
    return val;
  },
  oneOf(val, label, list) {
    if (!list.includes(val)) throw bad(`${label}の値が正しくありません`);
    return val;
  },
  id(val) {
    const n = Number(val);
    if (!Number.isInteger(n) || n <= 0) throw new HttpError(404, '見つかりません');
    return n;
  },
  email(val, label = 'メールアドレス', { required = true } = {}) {
    const s = v.str(val, label, { max: 254, required });
    if (s && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) throw bad(`${label}の形式が正しくありません`);
    return s;
  },
};

export function paging(query, { per = 50, maxPer = 200 } = {}) {
  const page = Math.max(1, Number.parseInt(query.get('page') || '1', 10) || 1);
  const size = Math.min(maxPer, Math.max(1, Number.parseInt(query.get('per') || String(per), 10) || per));
  return { page, per: size, offset: (page - 1) * size };
}

/** LIKE検索用に % と _ を逃がす */
export function likeParam(q) {
  return `%${q.replace(/[\\%_]/g, (m) => '\\' + m)}%`;
}

// ---- CSV（Excelで文字化けしないようBOM付きUTF-8） ----

export function toCsv(header, rows) {
  const cell = (val) => {
    if (val == null) return '';
    if (typeof val === 'number') return String(val);
    let s = String(val);
    // 数式として実行されないように（CSVインジェクション対策）
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [header, ...rows].map((r) => r.map(cell).join(','));
  return '﻿' + lines.join('\r\n') + '\r\n';
}

/** ハンドラから状態コードを変えて返すとき */
export const withStatus = (status, data) => ({ __status: status, data });
/** JSON以外（CSV・ファイル）を返すとき */
export const rawResponse = (body, headers) => ({ __raw: true, body, headers });

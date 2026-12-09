// お試し用のデータ。本番の画面と同じ API を順に呼んで作る。
// Node の scripts/seed-demo.js と、ブラウザだけで動くお試し版（demo/）の両方で使う
import { addDays, dueDateFor, toISODate } from '../public/js/calc.js';

export const DEMO_EMAIL = 'demo@example.com';
export const DEMO_PASSWORD = 'demo-pass-1234';

/**
 * call(method, path, body) で API を呼び、お試しデータを入れる。
 * 日付は now を基準にするので、いつ作っても「直近12か月分」になる
 */
export async function seedDemo(call, { now = new Date() } = {}) {
  // 毎回同じデータになるよう、決まった順の乱数を使う
  let seed = 42;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pick = (a) => a[Math.floor(rand() * a.length)];

  await call('POST', '/api/setup', { name: 'デモ 管理者', email: DEMO_EMAIL, password: DEMO_PASSWORD, company_name: 'サンプル制作室' });
  await call('PUT', '/api/settings', {
    company_name: 'サンプル制作室',
    representative: '代表 見本 太郎',
    registration_number: 'T1234567890123',
    postal_code: '150-0000',
    address: '東京都渋谷区見本町1-2-3 サンプルビル4F',
    phone: '03-0000-0000',
    email: 'billing@example.com',
    bank_info: '見本銀行 渋谷支店 普通 1234567\n口座名義 サンプルセイサクシツ',
    invoice_prefix: 'INV',
    quote_prefix: 'EST',
    default_due_rule: 'next_month_end',
    quote_valid_days: 30,
    tax_rounding: 'floor',
    default_tax_rate: 10,
    invoice_notes: '恐れ入りますが、振込手数料はご負担くださいますようお願いいたします。',
    quote_notes: '',
  });

  const clients = [];
  for (const c of [
    { name: '株式会社アオゾラ商事', kana: 'あおぞらしょうじ', contact_name: '佐藤 花子', department: '総務部', email: 'sato@example.com', payment_terms: 'next_month_end' },
    { name: '合同会社ミドリ工房', kana: 'みどりこうぼう', contact_name: '鈴木 一郎', email: 'suzuki@example.com', payment_terms: 'days:30' },
    { name: '有限会社サクラ食品', kana: 'さくらしょくひん', contact_name: '高橋 誠', email: 'takahashi@example.com', payment_terms: 'month_after_next_end' },
    { name: 'ひかりデザイン', kana: 'ひかりでざいん', contact_name: '田中 光', email: 'tanaka@example.com', payment_terms: '' },
    { name: '株式会社ヤマト物流', kana: 'やまとぶつりゅう', contact_name: '伊藤 健', department: '経営企画室', payment_terms: 'next_month_end' },
    { name: '山田 太郎', kana: 'やまだたろう', honorific: '様', payment_terms: 'days:14' },
  ]) {
    clients.push(await call('POST', '/api/clients', { honorific: '御中', postal_code: '100-0001', address: '東京都千代田区見本1-1', ...c }));
  }

  const items = [
    { name: 'Webサイト保守（月額）', unit: '式', unit_price: 50000, tax_rate: 10, category: '保守' },
    { name: 'システム開発', unit: '時間', unit_price: 6000, tax_rate: 10, category: '開発' },
    { name: 'デザイン制作', unit: '点', unit_price: 30000, tax_rate: 10, category: '制作' },
    { name: 'サーバー利用料', unit: '月', unit_price: 8000, tax_rate: 10, category: '保守' },
    { name: '打ち合わせ用お菓子', unit: '箱', unit_price: 1500, tax_rate: 8, category: '物販' },
    { name: '出張交通費', unit: '式', unit_price: 3200, tax_rate: 10, category: '経費' },
  ];
  for (const it of items) await call('POST', '/api/items', it);

  const today = toISODate(now);
  const linesFor = () => {
    const n = 1 + Math.floor(rand() * 3);
    return Array.from({ length: n }, () => {
      const it = pick(items);
      const qty = it.unit === '時間' ? 5 + Math.floor(rand() * 30) : 1 + Math.floor(rand() * 2);
      return { name: it.name, unit: it.unit, unit_price: it.unit_price, tax_rate: it.tax_rate, quantity: qty };
    });
  };

  // 12か月分の請求書
  for (let m = 11; m >= 0; m--) {
    const count = 2 + Math.floor(rand() * 3);
    for (let i = 0; i < count; i++) {
      const c = pick(clients);
      const day = 1 + Math.floor(rand() * 27);
      const issueD = new Date(now.getFullYear(), now.getMonth() - m, day);
      if (issueD > now) continue;
      const issue = toISODate(issueD);
      const due = dueDateFor(issue, c.payment_terms || 'next_month_end');
      const doc = await call('POST', '/api/documents', {
        kind: 'invoice', client_id: c.id, issue_date: issue, due_date: due,
        title: `${issueD.getMonth() + 1}月分 ${pick(['保守・運用', '開発作業', 'デザイン制作', 'サイト更新'])}`,
        lines: linesFor(), withholding_enabled: c.honorific === '様' ? false : false, status: 'issued',
      });
      // 期限が来たものはほぼ入金済み。一部は遅れ・一部入金
      const r = rand();
      if (due < today && r < 0.85) {
        const paidOn = addDays(due, -Math.floor(rand() * 10));
        await call('POST', `/api/documents/${doc.id}/payments`, { paid_on: paidOn < issue ? issue : paidOn, amount: doc.amount_due, method: '銀行振込' });
      } else if (r > 0.92) {
        await call('POST', `/api/documents/${doc.id}/payments`, { paid_on: addDays(issue, 10) > today ? today : addDays(issue, 10), amount: Math.floor(doc.amount_due / 2), method: '銀行振込', note: '分割1回目' });
      }
    }
  }

  // 個人への報酬（源泉徴収あり）
  const freelance = await call('POST', '/api/documents', {
    kind: 'invoice', client_id: clients[0].id, issue_date: today, due_date: dueDateFor(today, 'next_month_end'),
    title: '講演・原稿料', withholding_enabled: true, lines: [{ name: '講演料', quantity: 1, unit: '回', unit_price: 100000, tax_rate: 10 }],
  });
  // 下書きと取消
  await call('POST', '/api/documents', {
    kind: 'invoice', client_id: clients[3].id, issue_date: today, title: '来月分（下書き）', lines: linesFor(),
  });
  const voided = await call('POST', '/api/documents', {
    kind: 'invoice', client_id: clients[1].id, issue_date: addDays(today, -20), title: '金額まちがいのため再発行', lines: linesFor(), status: 'issued',
  });
  await call('POST', `/api/documents/${voided.id}/status`, { status: 'void' });

  // 見積書
  for (const [status, offset] of [['sent', -5], ['draft', 0], ['accepted', -40], ['rejected', -60], ['sent', -12]]) {
    const issue = addDays(today, offset);
    const q = await call('POST', '/api/documents', {
      kind: 'quote', client_id: pick(clients).id, issue_date: issue, due_date: addDays(issue, 30),
      title: pick(['新サイト制作', '予約システム開発', 'ロゴ・名刺デザイン', '保守契約の更新']), lines: linesFor(),
    });
    if (status !== 'draft') await call('POST', `/api/documents/${q.id}/status`, { status });
  }

  // 定期請求（今月の分は保存した時点で下書きが作られる）
  const thisMonth = today.slice(0, 7);
  await call('POST', '/api/recurring', {
    name: 'アオゾラ商事 Webサイト保守契約', client_id: clients[0].id, title: '{前月}月分 Webサイト保守',
    interval_months: 1, day_of_month: 1, start_month: thisMonth, auto_issue: false,
    lines: [
      { name: 'Webサイト保守（月額）', quantity: 1, unit: '式', unit_price: 50000, tax_rate: 10 },
      { name: 'サーバー利用料', quantity: 1, unit: '月', unit_price: 8000, tax_rate: 10 },
    ],
  });
  await call('POST', '/api/recurring', {
    name: 'ヤマト物流 システム保守（四半期）', client_id: clients[4].id, title: '{年}年{月}月 四半期保守',
    interval_months: 3, day_of_month: 0, start_month: thisMonth, auto_issue: false,
    lines: [{ name: 'システム保守（3か月分）', quantity: 1, unit: '式', unit_price: 120000, tax_rate: 10 }],
  });
    void freelance;}

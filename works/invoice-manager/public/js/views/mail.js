// 書類の送付・支払確認のメール文面を作り、メールアプリで開く（送信はメールアプリから）
import { html, yen, jpDate, field, formDialog, toast } from '../lib.js';

function addressee(c) {
  const lines = [`${c.name}${c.contact_name ? '' : ` ${c.honorific || '御中'}`}`];
  if (c.department) lines.push(c.department);
  if (c.contact_name) lines.push(`${c.contact_name} 様`);
  return lines.join('\n');
}

function signature(s) {
  return ['――――――――――――――――', s.company_name, s.representative, [s.phone && `TEL ${s.phone}`, s.email].filter(Boolean).join(' ／ ')]
    .filter(Boolean)
    .join('\n');
}

/** 文面の種類: send（送付）/ remind（支払いの確認） */
export function mailTemplate(d, type) {
  const s = d.issuer || {};
  const c = d.client || { name: d.client_name };
  const inv = d.kind === 'invoice';
  const docName = inv ? '請求書' : '見積書';
  const title = d.title ? `（${d.title}）` : '';
  const balance = d.amount_due - d.paid_amount;
  const intro = `いつもお世話になっております。${s.company_name || ''}でございます。`;

  if (type === 'remind') {
    return {
      subject: `【お支払いのご確認】請求書 ${d.number}${title}`,
      body: [
        addressee(c),
        '',
        intro,
        '',
        `${jpDate(d.issue_date)}付けでお送りいたしました下記の請求書につきまして、`,
        `お支払期限の${jpDate(d.due_date)}を過ぎておりますが、本日時点でご入金を確認できておりません。`,
        'お手数をおかけいたしますが、ご確認のほどよろしくお願いいたします。',
        '',
        `請求番号：${d.number}`,
        ...(d.title ? [`件名：${d.title}`] : []),
        `ご請求残高：${yen(balance)}`,
        `お支払期限：${jpDate(d.due_date)}`,
        ...(s.bank_info ? ['', '［お振込先］', s.bank_info] : []),
        '',
        'なお、本メールと行き違いでお手続きいただいている場合は、ご容赦くださいますようお願い申し上げます。',
        '',
        signature(s),
      ].join('\n'),
    };
  }

  const lines = [
    addressee(c),
    '',
    intro,
    '',
    `下記のとおり${docName}をお送りいたします。`,
    '添付のPDFをご確認くださいますよう、お願い申し上げます。',
    '',
    `${inv ? '請求番号' : '見積番号'}：${d.number}`,
    ...(d.title ? [`件名：${d.title}`] : []),
    inv ? `ご請求金額：${yen(d.amount_due)}` : `お見積金額：${yen(d.total)}（税込）`,
    ...(inv && d.due_date ? [`お支払期限：${jpDate(d.due_date)}`] : []),
    ...(!inv && d.due_date ? [`有効期限：${jpDate(d.due_date)}`] : []),
    ...(inv && s.bank_info ? ['', '［お振込先］', s.bank_info] : []),
    '',
    'ご不明な点がございましたら、お気軽にお問い合わせください。',
    '今後ともよろしくお願いいたします。',
    '',
    signature(s),
  ];
  return { subject: `【${docName}送付】${d.title || docName}（${d.number}）`, body: lines.join('\n') };
}

export async function openMailDialog(d, type = 'send') {
  const t = mailTemplate(d, type);
  const to = d.client?.email || '';
  const done = formDialog({
    title: type === 'remind' ? '支払いの確認メールを作成' : 'メールで送付',
    wide: true,
    submit: 'メールアプリで開く',
    body: html`
      ${field('宛先', html`<input name="to" type="email" value="${to}" placeholder="例：billing@example.com" />`, { hint: to ? '' : '取引先にメールアドレスが登録されていません' })}
      ${field('件名', html`<input name="subject" value="${t.subject}" />`)}
      ${field('本文', html`<textarea name="body" rows="16" class="mail-body">${t.body}</textarea>`, {
        hint: type === 'remind' ? '' : 'PDFは「印刷・PDF」から保存し、メールアプリで添付してください',
      })}
      <div><button type="button" class="btn btn-sm" data-copy>本文をコピー</button></div>`,
    onSubmit: (v) => {
      const q = `subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.body)}`;
      location.href = `mailto:${encodeURIComponent(v.to || '').replace(/%40/g, '@')}?${q}`;
      return true;
    },
  });
  const dialog = [...document.querySelectorAll('dialog[open]')].pop();
  dialog?.querySelector('[data-copy]')?.addEventListener('click', async () => {
    const f = dialog.querySelector('form');
    try {
      await navigator.clipboard.writeText(`件名：${f.subject.value}\n\n${f.body.value}`);
      toast('件名と本文をコピーしました');
    } catch {
      f.body.select();
      toast('コピーできませんでした。本文を選択したので、手動でコピーしてください', 'error');
    }
  });
  return done;
}

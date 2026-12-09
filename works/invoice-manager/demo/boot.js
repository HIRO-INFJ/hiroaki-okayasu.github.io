// お試し版の起動。ブラウザの中にデータベースを用意してから、本物の画面（public/js/app.js）を動かす
import { start, handle, clearSaved } from './server.js';
import { DEMO_EMAIL, DEMO_PASSWORD } from '../scripts/demo-data.js';

const app = document.getElementById('app');

try {
  globalThis.__SQL = await globalThis.initSqlJs({ locateFile: (f) => new URL(`./vendor/${f}`, import.meta.url).href });
  await start();
} catch (e) {
  console.error(e);
  app.innerHTML = '<div class="boot">お試し版を開けませんでした。ページを再読み込みしてください。</div>';
  throw e;
}

// 画面からの /api/ への問い合わせを、ブラウザの中の処理に回す
const realFetch = window.fetch.bind(window);
window.fetch = (input, init = {}) => {
  const href = typeof input === 'string' ? input : input.url;
  if (href.startsWith('/api/')) return handle(String(init.method || 'GET').toUpperCase(), href, init.body || '');
  return realFetch(input, init);
};

// CSV などのダウンロード（/api/ へのリンク）も、ブラウザの中で作ってファイルにする
document.addEventListener(
  'click',
  async (e) => {
    const a = e.target.closest?.('a[href^="/api/"]');
    if (!a) return;
    e.preventDefault();
    const res = await handle('GET', a.getAttribute('href'), '');
    if (!res.ok) {
      const { toast } = await import('../public/js/lib.js');
      toast((await res.json().catch(() => ({}))).error || 'ダウンロードできませんでした', 'error');
      return;
    }
    // 日本語のファイル名（filename*）があればそちらを使う。サーバー版でブラウザが付ける名前と揃える
    const cd = res.headers.get('Content-Disposition') || '';
    const utf8 = /filename\*=UTF-8''([^;]+)/i.exec(cd)?.[1];
    const name = utf8 ? decodeURIComponent(utf8) : /filename="([^"]+)"/.exec(cd)?.[1] || 'download';
    const url = URL.createObjectURL(await res.blob());
    const link = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  },
  true,
);

// 上の帯：お試し版であることと、最初のデータに戻すボタン
const bar = document.createElement('div');
bar.className = 'demo-bar';
bar.innerHTML = `<span><strong>お試し版</strong>　入力したデータはこのブラウザの中だけに保存され、外には送られません。</span>
  <span class="demo-login" hidden>ログイン：<span class="nw">${DEMO_EMAIL}</span> ／ <span class="nw">${DEMO_PASSWORD}</span></span>
  <button type="button" class="demo-reset">最初のデータに戻す</button>`;
document.body.prepend(bar);
const loginHint = bar.querySelector('.demo-login');
const showLoginHint = () => (loginHint.hidden = !location.hash.startsWith('#/login'));
addEventListener('hashchange', showLoginHint);
showLoginHint();
bar.querySelector('.demo-reset').addEventListener('click', async () => {
  const { confirmDialog } = await import('../public/js/lib.js');
  const ok = await confirmDialog({
    title: '最初のデータに戻しますか？',
    message: 'このブラウザに保存した変更はすべて消え、お試し用のデータを今日の日付で作り直します。',
    ok: '戻す',
    danger: true,
  });
  if (!ok) return;
  await clearSaved();
  // 「保存していない変更があります」の確認を出さずに読み込み直す
  location.hash = '#/';
  location.reload();
});

await import('../public/js/app.js');

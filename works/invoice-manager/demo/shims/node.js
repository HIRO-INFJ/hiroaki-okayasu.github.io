// node:fs・node:path・node:os・node:zlib・node:crypto・node:util の代わり。
// お試し版ではファイルの保存・圧縮などは使わない（使われたら分かるようにエラーにする）
const unavailable = (name) =>
  new Proxy(
    {},
    {
      get: (_, key) => () => {
        throw new Error(`お試し版では使えない機能です（${name}.${String(key)}）`);
      },
    },
  );

export default unavailable('node');
export const promisify = (fn) => (...args) => new Promise((ok, ng) => fn(...args, (e, v) => (e ? ng(e) : ok(v))));
export const fileURLToPath = (u) => String(u);

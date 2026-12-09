/** URL と処理を結びつける（本番のサーバーとお試し版で共通） */
export class Router {
  routes = [];
  add(method, pattern, handler, opts = {}) {
    this.routes.push({ method, parts: pattern.split('/').filter(Boolean), handler, opts });
  }
  get = (p, h, o) => this.add('GET', p, h, o);
  post = (p, h, o) => this.add('POST', p, h, o);
  put = (p, h, o) => this.add('PUT', p, h, o);
  del = (p, h, o) => this.add('DELETE', p, h, o);
  match(method, pathname) {
    const segs = pathname.split('/').filter(Boolean);
    let pathMatched = false;
    for (const r of this.routes) {
      if (r.parts.length !== segs.length) continue;
      const params = {};
      let ok = true;
      for (let i = 0; i < segs.length; i++) {
        const p = r.parts[i];
        if (p.startsWith(':')) params[p.slice(1)] = decodeURIComponent(segs[i]);
        else if (p !== segs[i]) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      pathMatched = true;
      if (r.method === method || (method === 'HEAD' && r.method === 'GET')) return { route: r, params };
    }
    return pathMatched ? { notAllowed: true } : null;
  }
}

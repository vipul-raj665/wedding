export default async function handler(req, res) {
  try {
    const serverModule = await import('../dist/server/server.js');
    const server = serverModule.default ?? serverModule;

    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers.host;
    const url = new URL(req.url, `${proto}://${host}`);

    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (v == null) continue;
      if (Array.isArray(v)) headers.set(k, v.join(',')); else headers.set(k, String(v));
    }

    const init = { method: req.method, headers };
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      init.body = req;
    }

    const request = new Request(url.toString(), init);
    const response = await server.fetch(request, {}, {});

    res.statusCode = response.status;
    response.headers.forEach((v, k) => res.setHeader(k, v));
    const buf = Buffer.from(await response.arrayBuffer());
    res.end(buf);
  } catch (err) {
    console.error('SSR handler error', err);
    res.statusCode = 500;
    res.setHeader('content-type', 'text/html; charset=utf-8');
    res.end('<h1>Server error</h1>');
  }
}

// Serve the static export with canonical page URLs and genuine HTTP errors.

const MIME = new Map(Object.entries({
  html: 'text/html; charset=utf-8',
  js: 'application/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  json: 'application/json; charset=utf-8',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  svg: 'image/svg+xml',
  webp: 'image/webp',
  gif: 'image/gif',
  ico: 'image/x-icon',
  mp4: 'video/mp4',
  xml: 'application/xml',
  txt: 'text/plain; charset=utf-8',
  woff: 'font/woff',
  woff2: 'font/woff2',
  ttf: 'font/ttf',
  otf: 'font/otf',
  eot: 'application/vnd.ms-fontobject',
}));

const PERMANENT_REDIRECTS = new Map([
  ['/careers', '/career'],
]);

function canonicalPath(pathname) {
  let path = pathname.replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/';
  if (path === '/index.html') return '/';
  if (path.endsWith('.html')) path = path.slice(0, -5);
  return path;
}

function toKey(path) {
  if (path === '/') return 'index.html';
  const key = path.slice(1);
  return key.split('/').pop().includes('.') ? key : `${key}.html`;
}

function contentType(key) {
  const ext = key.split('.').pop()?.toLowerCase() || '';
  return MIME.get(ext) || 'application/octet-stream';
}

function market(req) {
  const country = String(req.cf?.country || req.headers.get('cf-ipcountry') || '').toUpperCase();
  return { country, nigeria: country === 'NG' };
}

export function rewriteRegistrationHref(href) {
  const decodedHref = href.replace(/&(?:amp|#0*38|#x0*26);/gi, '&');
  try {
    const target = new URL(decodedHref);
    if (target.origin !== 'https://m.venmail.io' || target.pathname !== '/register') return href;
    const type = (target.searchParams.get('type') || '').toLowerCase();
    if (type !== 'personal' && type !== 'assistant') {
      // Bare/generic register links are business signup intent: preselect the Business plan
      // (mirrored as plan + business_plan) instead of falling back to the backend default.
      const plan = (target.searchParams.get('plan') || target.searchParams.get('business_plan') || 'business').toLowerCase();
      target.searchParams.set('type', 'business');
      target.searchParams.set('plan', plan);
      target.searchParams.set('business_plan', plan);
    }
    target.searchParams.set('signup_source', 'cloudflare_landing');
    return target.href;
  } catch {
    return href;
  }
}

export function addLandingAttribution(response, method) {
  if (method === 'HEAD' || !response.headers.get('content-type')?.toLowerCase().startsWith('text/html') || typeof HTMLRewriter !== 'function') return response;

  return new HTMLRewriter().on('a[href]', {
    element(anchor) {
      const href = anchor.getAttribute('href');
      if (!href) return;
      const rewritten = rewriteRegistrationHref(href);
      if (rewritten !== href) anchor.setAttribute('href', rewritten);
    },
  }).transform(response);
}

async function canServeBlogRoute(bucket, route) {
  const manifest = await bucket.get('blog/routes.json');
  if (!manifest) return true; // Older releases predate the route manifest.
  const paths = await new Response(manifest.body).json();
  return Array.isArray(paths) && paths.includes(route);
}

const worker = {
  async fetch(req, env) {
    if (!['GET', 'HEAD'].includes(req.method)) return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    const url = new URL(req.url);
    const canonical = canonicalPath(url.pathname);
    const movedTo = PERMANENT_REDIRECTS.get(canonical);
    if (movedTo) {
      if (url.hostname === 'www.venmail.io') url.hostname = 'venmail.io';
      url.pathname = movedTo;
      url.protocol = 'https:';
      return new Response(null, { status: 301, headers: { Location: url.href, 'cache-control': 'no-cache' } });
    }
    if (canonical === '/__market') {
      return Response.json(market(req), { headers: { 'cache-control': 'no-store', 'vary': 'CF-IPCountry' } });
    }
    const requestedKey = toKey(canonical);
    let servedKey = requestedKey;
    const blogRoute = requestedKey.match(/^blog\/(.+)\.html$/)?.[1]
      ?? requestedKey.match(/^_next\/data\/[^/]+\/blog\/(.+)\.json$/)?.[1];
    const active = !blogRoute || await canServeBlogRoute(env.BUCKET, `/blog/${blogRoute}`);
    let obj = active ? await env.BUCKET.get(requestedKey) : null;
    const status = !obj || requestedKey === '404.html' ? 404 : 200;
    if (url.hostname === 'www.venmail.io' || (status === 200 && canonical !== url.pathname)) {
      if (url.hostname === 'www.venmail.io') url.hostname = 'venmail.io';
      if (status === 200) url.pathname = canonical;
      url.protocol = 'https:';
      return new Response(null, { status: 301, headers: { Location: url.href, 'cache-control': 'no-cache' } });
    }
    if (status === 404) {
      servedKey = '404.html';
      obj = await env.BUCKET.get(servedKey);
    }
    if (!obj) return new Response(req.method === 'HEAD' ? null : 'Not found', { status: 404, headers: { 'cache-control': 'no-cache', 'x-robots-tag': 'noindex' } });

    const ct = contentType(servedKey);
    const headers = new Headers();
    if (obj.writeHttpMetadata) obj.writeHttpMetadata(headers);
    headers.set('content-type', ct);
    headers.set('x-served-key', servedKey);
    headers.set('x-requested-key', requestedKey);
    headers.set('cache-control', servedKey.startsWith('_next/static/') ? 'public, max-age=31536000, immutable' : 'no-cache');
    headers.set('x-content-type-options', 'nosniff');
    if (status === 404 || (ct.startsWith('text/html') && url.hostname !== 'venmail.io')) {
      headers.set('x-robots-tag', 'noindex');
    }
    return addLandingAttribution(new Response(req.method === 'HEAD' ? null : obj.body, { status, headers }), req.method);
  },
};

export default worker;

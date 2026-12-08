const primaryHost = 'venmail.io';
const discovery = new Set(['/sitemap.xml', '/rss.xml', '/blog/llms.txt']);

export function createRequestHandler({ landing, cms, isLegacyGuide }) {
  return (request) => {
    const url = new URL(request.url);
    if (url.pathname === '/_emdash' || url.pathname.startsWith('/_emdash/')) return cms(request);

    const normalized = url.pathname.replace(/\/{2,}/g, '/').replace(/\/+$/, '').replace(/\.html$/, '');
    const path = normalized === '/blog/page/1' ? '/blog' : normalized.replace(/^(\/blog\/topic\/[a-z0-9-]+)\/1$/, '$1');
    const slug = path.match(/^\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)$/)?.[1];
    const blogPage = path === '/blog' || path.startsWith('/blog/page/') || path.startsWith('/blog/topic/') ||
      (slug && !isLegacyGuide(slug));
    if (!blogPage && !discovery.has(path)) return landing(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    if (url.hostname === 'www.venmail.io' || path !== url.pathname) {
      if (url.hostname === 'www.venmail.io') url.hostname = primaryHost;
      if (url.hostname === primaryHost) url.protocol = 'https:';
      url.pathname = path;
      return new Response(null, { status: 301, headers: { Location: url.href, 'Cache-Control': 'no-cache' } });
    }
    return cms(request);
  };
}

// Content negotiation in front of the static assets: a request that sends `Accept: text/markdown`
// gets the page's Markdown copy (written by scripts/build-markdown.mjs). Everything else is the static file.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Markdown only when the client ranks it above HTML; a crawler that merely lists it must still get the page.
    const accept = (request.headers.get('Accept') || '').toLowerCase();
    const q = (type) => {
      const m = accept.match(new RegExp(`(?:^|,)\\s*${type}\\s*(?:;([^,]*))?(?:,|$)`));
      if (!m) return 0;
      const v = /(?:^|;)\s*q=([\d.]+)/.exec(m[1] || '');
      return v ? Number(v[1]) : 1;
    };
    const wantsMarkdown = q('text/markdown') > q('text/html');
    if (wantsMarkdown && (request.method === 'GET' || request.method === 'HEAD') && !/\.[a-z0-9]+$/i.test(url.pathname)) {
      const file = url.pathname.endsWith('/') ? `${url.pathname}index.md` : `${url.pathname}.md`;
      const copy = await env.ASSETS.fetch(new URL(file, url));
      if (copy.ok) {
        const text = await copy.text();
        return new Response(request.method === 'HEAD' ? null : text, {
          headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=300, must-revalidate',
            'Vary': 'Accept',
            'X-Markdown-Tokens': String(Math.ceil(text.length / 4)),
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }
    }
    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.append('Vary', 'Accept'); // caches must keep the HTML and Markdown answers apart
    if (url.pathname.endsWith('.md')) response.headers.set('X-Robots-Tag', 'noindex'); // the page itself is the canonical
    return response;
  },
};

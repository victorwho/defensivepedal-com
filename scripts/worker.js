// Content negotiation in front of the static assets: a request that sends `Accept: text/markdown`
// gets the page's Markdown copy (written by scripts/build-markdown.mjs). Everything else is the static file.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const wantsMarkdown = /\btext\/markdown\b/i.test(request.headers.get('Accept') || '');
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

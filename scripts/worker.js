// Content negotiation in front of the static assets: a request that sends `Accept: text/markdown`
// gets the page's Markdown copy (written by scripts/build-markdown.mjs). Everything else is the static file.
// The homepage's Link header for agent discovery (RFC 8288). Keep it identical to the `/` rule in _headers,
// which sets it on the HTML response; this copy covers the Markdown response built below.
const HOME_LINK = '</llms.txt>; rel="describedby"; type="text/plain", </methodology>; rel="service-doc"; type="text/html", '
  + '</sitemap.xml>; rel="sitemap"; type="application/xml", </feed.xml>; rel="alternate"; type="application/rss+xml"';

const MCP_UPSTREAM = 'https://defpedal-api-iq7tejwjta-lm.a.run.app/mcp';
// Public key that proves to the official MCP registry that we own this domain.
const MCP_REGISTRY_AUTH = 'v=MCPv1; k=ed25519; p=njC1F/7R1NMpMnREXOEDaOC6jv796amKVTXlzU+YmRA=';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Plain http used to answer 200, so search engines indexed every page twice. Local dev stays on http.
    if (url.protocol === 'http:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    // The Claude connector runs in the app's API; this gives it an address on our own domain.
    if (url.pathname === '/mcp') return fetch(new Request(MCP_UPSTREAM, request));
    if (url.pathname === '/.well-known/mcp-registry-auth') {
      return new Response(MCP_REGISTRY_AUTH, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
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
            'Content-Signal': 'search=yes, ai-input=yes, ai-train=yes', // same preferences as robots.txt
            'X-Markdown-Tokens': String(Math.ceil(text.length / 4)),
            'X-Content-Type-Options': 'nosniff',
            ...(url.pathname === '/' && { Link: HOME_LINK }),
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

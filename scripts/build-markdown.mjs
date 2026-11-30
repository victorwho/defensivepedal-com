// Writes a Markdown copy of every public page next to its HTML (index.html -> index.md).
// scripts/worker.js serves that copy to requests that send `Accept: text/markdown`.
import { SITE, pages, read, write } from './lib.mjs';

const ENT = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", minus: '−', times: '×', middot: '·', copy: '©',
  rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…', rarr: '→', larr: '←' };
const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => (e[0] !== '#' ? ENT[e] ?? m
  : String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : Number(e.slice(1)))));
const flat = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const wrap = (mark) => (m, tag, inner) => (flat(inner) ? `${mark}${inner.trim()}${mark}` : '');
const DROP = 'script|style|svg|nav|header|footer|form|noscript|template|button|select|canvas|iframe|video';

export function toMarkdown(html, url) {
  const absolute = (href) => (/^(https?:|mailto:|tel:)/.test(href) ? href : new URL(href, `${SITE}${url}`).href);
  const scope = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const body = scope[1]
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(new RegExp(`<(${DROP})\\b[\\s\\S]*?</\\1>`, 'gi'), '')
    .replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, inner) => (flat(inner) ? `[${flat(inner)}](${absolute(href)})` : ''))
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, wrap('**'))
    .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, wrap('*'))
    .replace(/<table\b[\s\S]*?<\/table>/gi, (table) => {
      const rows = [...table.matchAll(/<tr\b[\s\S]*?<\/tr>/gi)]
        .map((r) => [...r[0].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) => flat(c[1]).replace(/\|/g, '\\|')));
      if (!rows.length) return '';
      const line = (cells) => `| ${cells.join(' | ')} |`;
      return `\n\n${[line(rows[0]), line(rows[0].map(() => '---')), ...rows.slice(1).map(line)].join('\n')}\n\n`;
    })
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (m, n, inner) => `\n\n${'#'.repeat(n)} ${flat(inner)}\n\n`)
    .replace(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi, (m, inner) => `\n\n**${flat(inner)}**\n\n`)
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (m, inner) => `\n- ${flat(inner)}`)
    .replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (m, inner) => `\n\n> ${flat(inner)}\n\n`)
    .replace(/<\/?(p|div|section|article|figure|figcaption|ul|ol|details|br|hr|dl|dt|dd)\b[^>]*>/gi, '\n\n')
    .replace(/<[^>]+>/g, '');
  const text = decode(body).split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return `${text}\n\nSource: ${SITE}${url}\n`;
}

export const markdownFile = (file) => file.replace(/\.html$/, '.md');

export function writeMarkdown() {
  for (const page of pages.filter((p) => !p.hidden)) write(markdownFile(page.file), toMarkdown(read(page.file), page.url));
}

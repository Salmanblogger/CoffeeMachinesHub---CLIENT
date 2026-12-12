// Safe, dependency-free parser for the blog content mini-format. Shared by the
// React renderer (src/pages/BlogPost.tsx) and the prerender script
// (scripts/generate-route-html.mjs), so it must stay plain JS. It never produces
// raw HTML: callers render the returned blocks/tokens as elements or escaped text.
//
// Supported (one block per line):
//   ## Heading / ### Subheading
//   1. Numbered step (consecutive lines form one list; "1. **Title:** text" for tutorial steps)
//   - Bullet item
//   | Col A | Col B |   (first row = header, "| --- |" separator row is skipped)
//   ![alt text](/images/photo.jpg)  (figure with caption; only /images/... or https://... sources)
//   > **Pro Tip:** text  /  > **Warning:** text  /  > **Note:** text   (callout cards)
//   anything else = paragraph
// Inline: **bold** and [label](/path | https://... | mailto: | tel: | #anchor)

export const slugify = (text) =>
  String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';

const SAFE_HREF = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i;
const SAFE_IMG = /^(\/images\/[A-Za-z0-9._\/-]+|https:\/\/[^\s)]+)$/i;
export const safeImageSrc = (src) => { const s = String(src).trim(); return SAFE_IMG.test(s) && !s.includes('..') ? s : null; };
export const safeHref = (href) => (SAFE_HREF.test(String(href).trim()) ? String(href).trim() : null);

/** Inline tokens: { t: 'text', v } | { t: 'bold', children } | { t: 'link', label, href } */
export const parseInline = (text) => {
  const tokens = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) tokens.push({ t: 'text', v: text.slice(last, m.index) });
    if (m[1] !== undefined) {
      tokens.push({ t: 'bold', children: parseInline(m[1]) });
    } else {
      const href = safeHref(m[3]);
      tokens.push(href ? { t: 'link', label: m[2], href } : { t: 'text', v: m[2] });
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) tokens.push({ t: 'text', v: text.slice(last) });
  return tokens;
};

const splitRow = (line) => line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
const isSeparatorRow = (line) => /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(line);

const calloutVariant = (label) => {
  const l = (label || '').toLowerCase();
  if (/warn|caution|danger|safety/.test(l)) return 'warning';
  if (/tip/.test(l)) return 'tip';
  return 'note';
};

/**
 * Blocks:
 *  { type: 'h2' | 'h3', text, id } | { type: 'p', text } | { type: 'ul', items }
 *  { type: 'ol', items: [{ title, text }] } | { type: 'table', head, rows }
 *  { type: 'img', src, alt }
 *  { type: 'callout', variant: 'tip' | 'warning' | 'note', label, text }
 */
export const parseBlocks = (content) => {
  const blocks = [];
  const used = new Map();
  const uniqueId = (text) => {
    const base = slugify(text);
    const n = used.get(base) || 0;
    used.set(base, n + 1);
    return n ? base + '-' + (n + 1) : base;
  };
  let cur = null; // current list/table/callout being collected
  const flush = () => { if (cur) { blocks.push(cur); cur = null; } };
  for (const raw of String(content || '').split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    let m;
    if ((m = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(line))) {
      flush();
      const src = safeImageSrc(m[2]);
      if (src) blocks.push({ type: 'img', src, alt: m[1] });
    } else if ((m = /^(#{2,3})\s+(.*)$/.exec(line))) {
      flush();
      blocks.push({ type: m[1].length === 2 ? 'h2' : 'h3', text: m[2], id: uniqueId(m[2]) });
    } else if ((m = /^\d+[.)]\s+(.*)$/.exec(line))) {
      if (!cur || cur.type !== 'ol') { flush(); cur = { type: 'ol', items: [] }; }
      const s = /^\*\*([^*]+?):?\*\*:?\s*(.*)$/.exec(m[1]);
      cur.items.push(s ? { title: s[1].replace(/:$/, ''), text: s[2] } : { title: '', text: m[1] });
    } else if ((m = /^[-*]\s+(.*)$/.exec(line))) {
      if (!cur || cur.type !== 'ul') { flush(); cur = { type: 'ul', items: [] }; }
      cur.items.push(m[1]);
    } else if (line.startsWith('|')) {
      if (!cur || cur.type !== 'table') { flush(); cur = { type: 'table', head: splitRow(line), rows: [] }; }
      else if (!isSeparatorRow(line)) cur.rows.push(splitRow(line));
    } else if (line.startsWith('>')) {
      const body = line.replace(/^>\s?/, '');
      if (cur && cur.type === 'callout') { cur.text += (cur.text ? ' ' : '') + body; continue; }
      flush();
      const lm = /^\*\*([^*]+?):?\*\*:?\s*(.*)$/.exec(body);
      cur = lm ? { type: 'callout', variant: calloutVariant(lm[1]), label: lm[1].replace(/:$/, ''), text: lm[2] }
               : { type: 'callout', variant: 'note', label: '', text: body };
    } else {
      flush();
      blocks.push({ type: 'p', text: line });
    }
  }
  flush();
  return blocks;
};

/** Plain text of inline markup (for JSON-LD and meta). */
export const stripInline = (text) =>
  String(text || '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1');

/** Word count of the article body, ignoring markup symbols. */
export const countWords = (content) =>
  stripInline(String(content || '').split('\n').filter((l) => !/^!\[/.test(l.trim())).join('\n')).split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;

/** Reading time in minutes (~200 words per minute, plus a minute for tables and steps). */
export const readTime = (content) => Math.max(1, Math.round(countWords(content) / 200) + 1);

/** Table of contents from H2 headings. */
export const tableOfContents = (blocks) => blocks.filter((b) => b.type === 'h2').map((b) => ({ id: b.id, text: stripInline(b.text) }));

/** HowTo steps: the first numbered list under the H2 whose text matches post.howTo.section. */
export const howToSteps = (blocks, section) => {
  let inSection = !section;
  for (const b of blocks) {
    if (b.type === 'h2') inSection = !section || b.text === section || b.id === section;
    else if (inSection && b.type === 'ol') return b.items.map((it, i) => ({ name: stripInline(it.title || 'Step ' + (i + 1)), text: stripInline(it.text || it.title) }));
  }
  return [];
};

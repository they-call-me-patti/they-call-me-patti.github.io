/**
 * Obsidian-style callouts for Markdown posts (also covers GitHub's alerts).
 * A Sätteri hast plugin — Astro 7's default Markdown processor; remark plugins
 * don't run on it.
 *
 *   > [!warning]                      → "Warning" callout
 *   > [!tip] Use nmap's -sV flag      → custom title
 *   > [!success] Flag captured        → title only, no body
 *   > [!faq]- Is this legal?          → foldable, starts collapsed
 *   > [!example]+ Full payload        → foldable, starts open
 *   > [!flag] Anything else           → unknown types get the default (note) style
 *
 * Types are case-insensitive; callouts can be nested (`> > [!note]`).
 * Output:
 *
 *   <div class="callout callout-warning" data-callout="warning" role="note">
 *     <p class="callout-title">Warning</p>
 *     <div class="callout-content">…</div>
 *   </div>
 *
 * Foldable callouts use <details>/<summary> instead (no JavaScript needed).
 * Styles live in src/styles/global.css under `.callout`.
 */
import { defineHastPlugin } from 'satteri';

/** Styles with their own colour in global.css. */
const STYLES = new Set([
  'note', 'abstract', 'info', 'todo', 'tip', 'important', 'success', 'question',
  'warning', 'caution', 'failure', 'danger', 'bug', 'example', 'quote',
]);

/** Obsidian aliases → the style they share. */
const ALIASES = {
  summary: 'abstract', tldr: 'abstract',
  hint: 'tip',
  check: 'success', done: 'success',
  help: 'question', faq: 'question',
  attention: 'warning',
  fail: 'failure', missing: 'failure',
  error: 'danger',
  cite: 'quote',
};

/** Default titles that aren't just the capitalised type name. */
const LABELS = { tldr: 'TL;DR', faq: 'FAQ' };

const MARKER = /^\[!([a-z][\w-]*)\]([+-]?)[ \t]*/i;

const isBlank = (n) => n.type === 'text' && !n.value.trim();
const isBreak = (n) => n.type === 'element' && n.tagName === 'br';
const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });

const defaultTitle = (type) =>
  LABELS[type] ?? type.replace(/[-_]+/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

/** Split inline nodes at the first line break: [first line, everything after]. */
function splitFirstLine(nodes) {
  const first = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    if (isBreak(n)) return [first, nodes.slice(i + 1)];
    if (n.type === 'text' && n.value.includes('\n')) {
      const at = n.value.indexOf('\n');
      const before = n.value.slice(0, at);
      const after = n.value.slice(at + 1);
      if (before) first.push({ ...n, value: before });
      return [first, [...(after ? [{ ...n, value: after }] : []), ...nodes.slice(i + 1)]];
    }
    first.push(n);
  }
  return [first, []];
}

function trimEnd(nodes) {
  const last = nodes.at(-1);
  if (last?.type === 'text') {
    const value = last.value.trimEnd();
    return value ? [...nodes.slice(0, -1), { ...last, value }] : nodes.slice(0, -1);
  }
  return nodes;
}

/** Turn a blockquote into a callout, or return undefined to leave it alone. */
function toCallout(quote) {
  const children = [...quote.children];
  const paraIndex = children.findIndex((n) => !isBlank(n));
  const para = children[paraIndex];
  if (para?.type !== 'element' || para.tagName !== 'p') return;
  const first = para.children[0];
  if (first?.type !== 'text') return;
  const match = first.value.match(MARKER);
  if (!match) return;

  const type = match[1].toLowerCase();
  const fold = match[2]; // '' | '+' | '-'
  const style = STYLES.has(type) ? type : ALIASES[type] ?? 'note';

  // Everything on the marker's line after it is the title; the rest is body.
  const rest = first.value.slice(match[0].length);
  const inline = [...(rest ? [{ ...first, value: rest }] : []), ...para.children.slice(1)];
  const [titleLine, afterTitle] = splitFirstLine(inline);
  const title = trimEnd(titleLine);
  while (afterTitle[0] && (isBlank(afterTitle[0]) || isBreak(afterTitle[0]))) afterTitle.shift();

  const body = children.slice(paraIndex + 1);
  if (afterTitle.length) body.unshift({ ...para, children: afterTitle });
  const content = body.some((n) => !isBlank(n)) ? [el('div', { className: ['callout-content'] }, body.map(transform))] : [];

  const custom = title.some((n) => !isBlank(n));
  const titleNodes = custom ? title : [{ type: 'text', value: defaultTitle(type) }];
  const titleClass = ['callout-title', ...(custom ? ['callout-title-custom'] : [])];
  const className = ['callout', `callout-${style}`];

  if (fold) {
    return el('details', { className: [...className, 'callout-fold'], dataCallout: type, open: fold === '+' }, [
      el('summary', { className: titleClass }, titleNodes),
      ...content,
    ]);
  }
  return el('div', { className, dataCallout: type, role: 'note' }, [
    el('p', { className: titleClass }, titleNodes),
    ...content,
  ]);
}

/** Recurse so callouts nested inside callouts are converted too. */
function transform(node) {
  if (node.type !== 'element') return node;
  if (node.tagName === 'blockquote') {
    const callout = toCallout(node);
    if (callout) return callout;
  }
  if (!node.children?.length) return node;
  const children = node.children.map(transform);
  return children.some((c, i) => c !== node.children[i]) ? { ...node, children } : node;
}

export default defineHastPlugin({
  name: 'callouts',
  element: {
    filter: ['blockquote'],
    visit(quote, ctx) {
      // Nested blockquotes are handled by their outermost blockquote's transform.
      for (let p = ctx.parent(quote); p; p = ctx.parent(p)) {
        if (p.type === 'element' && p.tagName === 'blockquote') return;
      }
      const result = transform(quote);
      if (result !== quote) return result;
    },
  },
});

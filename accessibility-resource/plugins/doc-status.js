// @ts-check
/**
 * Publishes the `status` and `title` of every doc as global data, keyed by
 * route (for example "/docs/for-users/by-disability-type/vision/screen-readers").
 *
 * The homepage, the audience pages and Hot Topics use it to label links to
 * pages that are not finished, so no visitor follows a link to a draft without
 * being told first. The label disappears on its own when a page's frontmatter
 * changes to `status: published`.
 */
import fs from 'node:fs';
import path from 'node:path';

const UNFINISHED = new Set(['draft', 'wip', 'planned', 'review-needed']);

/** @param {string | undefined} status */
export function isUnfinished(status) {
  return UNFINISHED.has(String(status ?? '').toLowerCase());
}

/** Reads `title` and `status` from the frontmatter block. @param {string} text */
function readFrontMatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  /** @type {{title?: string, status?: string}} */
  const result = {};
  if (!match) return result;
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^(title|status):\s*(.*)$/.exec(line);
    if (!field) continue;
    let value = field[2].trim();
    const quoted = /^(["'])(.*)\1/.exec(value);
    // Unquoted values may carry a trailing YAML comment.
    value = quoted ? quoted[2] : value.replace(/\s+#.*$/, '');
    result[field[1]] = value;
  }
  return result;
}

/** Docs route for a file path relative to the docs folder. @param {string} relPath */
function routeFor(relPath) {
  const parts = relPath.split(path.sep).map((part) => part.replace(/^\d+-/, ''));
  const file = parts.pop() ?? '';
  if (file !== '_intro.md' && file !== 'index.md') {
    parts.push(file.replace(/\.mdx?$/, ''));
  }
  return ['/docs', ...parts].join('/');
}

/** @param {string} dir @param {string} root @param {Record<string, {status?: string, title?: string}>} out */
function walk(dir, root, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, root, out);
      continue;
    }
    if (!/\.mdx?$/.test(entry.name) || entry.name.startsWith('.')) continue;
    // Docusaurus ignores files that start with "_"; "_intro.md" is the source
    // of a generated index.md, so it stands in for the section page.
    if (entry.name.startsWith('_') && entry.name !== '_intro.md') continue;
    const route = routeFor(path.relative(root, full));
    // A generated index.md copies its frontmatter from _intro.md; keep whichever was read first.
    if (out[route]) continue;
    out[route] = readFrontMatter(fs.readFileSync(full, 'utf8'));
  }
}

/** @param {import('@docusaurus/types').LoadContext} context */
export default function docStatusPlugin(context) {
  const docsDir = path.join(context.siteDir, 'docs');
  return {
    name: 'a11yhub-doc-status',
    getPathsToWatch() {
      return [path.join(docsDir, '**/*.{md,mdx}')];
    },
    async loadContent() {
      /** @type {Record<string, {status?: string, title?: string}>} */
      const docs = {};
      walk(docsDir, docsDir, docs);
      return docs;
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData({ docs: content });
    },
  };
}

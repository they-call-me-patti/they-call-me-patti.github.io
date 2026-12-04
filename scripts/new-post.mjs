#!/usr/bin/env node
// Usage: npm run new -- "My Post Title"
// Creates src/content/posts/<slug>.md as a draft. No dependencies.
// Keep the template in sync with .vscode/posts.code-snippets.
import { existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Usage: npm run new -- "Post Title"');
  process.exit(1);
}

const slug = title
  .normalize('NFKD')
  .replace(/[̀-ͯ]/g, '') // strip accents
  .toLowerCase()
  .replace(/&/g, ' and ')
  .replace(/['’]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!slug) {
  console.error(`Could not make a URL slug from "${title}".`);
  process.exit(1);
}

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'src', 'content', 'posts', `${slug}.md`);

if (existsSync(file)) {
  console.error(`Already exists: ${path.relative(root, file).replaceAll('\\', '/')}`);
  process.exit(1);
}

const template = `---
title: ${JSON.stringify(title)}
description: "One-sentence summary used for the meta description, RSS and social cards."
pubDate: ${today}
# updatedDate: ${today}
# ogImage: images/${slug}/cover.png
tags: ["general"]
# pinned: true
draft: true
---

Start writing here.
`;

writeFileSync(file, template, 'utf8');
console.log(`Created ${path.relative(root, file).replaceAll('\\', '/')}`);
console.log(`Preview (npm run dev): http://localhost:4321/posts/${slug}.html`);

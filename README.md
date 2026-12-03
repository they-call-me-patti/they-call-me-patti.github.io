# False Positive — 0xpatti.dev

Personal blog and résumé of Michael Pattison. Built with [Astro](https://astro.build) and Tailwind CSS v4, deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run it locally

```bash
npm ci            # install exact versions from package-lock.json
npm run dev       # http://localhost:4321, live reload, drafts visible
npm run build     # production build into dist/ (drafts excluded)
npm run preview   # serve dist/ to check the production build
```

Requires Node 22.23+ or 24 (CI uses Node 24).

## Writing a new post

Posts are Markdown files in `src/content/posts/`. The file name becomes the URL: `my-post.md` → `https://0xpatti.dev/posts/my-post.html`.

**Option 1: from the terminal**

```bash
npm run new -- "My Post Title"
```

This creates `src/content/posts/my-post-title.md` with the front matter filled in, today's date and `draft: true`. It won't overwrite an existing file.

**Option 2: in VS Code**

Create `src/content/posts/my-post-title.md`, type `post`, press <kbd>Tab</kbd>, then tab through the fields.

Either way you get this front matter:

```yaml
---
title: "My Post Title"
description: "One sentence. Used for the meta description, RSS and social cards."
pubDate: 2026-12-02
# updatedDate: 2026-12-10        # optional, shown as "Updated …"
# ogImage: images/my-post-title/cover.png   # optional social card, ideally 1200x630
tags: ["general"]                # the first tag is shown on the homepage card
draft: true
---
```

The post layout already renders the title as the page `<h1>`, with the description beneath it. Start the body at `##` headings. Plain Markdown is styled automatically (the Tailwind Typography `prose` classes), so you don't need any classes or HTML. Inline HTML still works if you need it.

To publish, set `draft: false`, then commit and push to `main`. The workflow builds and deploys in about a minute. The homepage list, RSS feed and sitemap update automatically.

## Drafts

- `draft: true` posts appear in `npm run dev` with a **Draft** badge and a `noindex` tag, so you can preview them as they'll look.
- They are left out of `npm run build` entirely: no page, no homepage card, no RSS item, no sitemap entry. It's safe to push a draft to `main`.

## Images

Put post images in `src/content/posts/images/<post-name>/` and reference them with a normal relative Markdown path:

```markdown
![Nmap output after the initial scan](images/my-post-title/nmap.png)
```

In VS Code you don't need to do this by hand. **Paste or drag an image into the post**, and `.vscode/settings.json` copies it into `images/<post-name>/` and inserts the link for you.

At build time `astro:assets` converts these images to WebP and adds `width`, `height`, `loading="lazy"` and `decoding="async"`. Commit the originals, but resize anything huge to ~1600px wide first. A broken image path fails the build, so you'll know before it ships. Write `alt` text that describes what the image shows, and redact personal or customer data from screenshots.

Every page uses `src/assets/og-default.png` as its social card unless a post sets `ogImage`. Its source is `src/assets/og-default.svg`, and the comment at the top of that file has the command to re-render it.

## Project layout

```text
src/
  content/posts/        Markdown posts (+ images/<post-name>/)
  content.config.ts     post front-matter schema
  pages/                index, about/ (résumé), posts/[slug], 404, rss.xml
  layouts/              BaseLayout (analytics TODO lives here), PostLayout
  components/           BaseHead (SEO/OG/Twitter tags), SiteHeader, SiteFooter
  styles/global.css     Tailwind, design tokens, prose theme, print rules
public/                 copied as-is: CNAME, robots.txt, favicon.svg
scripts/new-post.mjs    `npm run new`
.github/                deploy workflow + Dependabot
```

## Notes

- **URLs:** `build.format: 'preserve'` keeps the original URLs (`/posts/<slug>.html`, `/about/`). Don't change it without adding redirects.
- **Feeds:** RSS is at `/rss.xml` and the sitemap at `/sitemap-index.xml`. Both are generated.
- **Résumé printing:** the résumé prints cleanly to PDF from the browser. The `@media print` rules are in `global.css`.
- **Analytics:** the Cloudflare Web Analytics snippet is commented out in `src/layouts/BaseLayout.astro`. Add your token and uncomment it.
- **Deploys:** these need **Settings → Pages → Source: GitHub Actions**. The custom domain is set in the same screen.

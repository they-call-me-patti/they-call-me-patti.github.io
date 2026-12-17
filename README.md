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

## Comments and sharing

Each published post ends with share buttons (LinkedIn, X, copy link) and a comments section powered by [giscus](https://giscus.app). The share buttons are plain links with no third-party scripts. Comments are stored as **GitHub Discussions** in this repo, in the **Comments** category, with one discussion per post. Readers sign in with GitHub to comment, and the comment is posted under their own account.

- Settings live in `GISCUS` in `src/consts.ts`. Blank out `categoryId` to switch comments off on every post.
- Draft posts never show comments.
- A post's discussion is created by its first comment and titled with the post's file name (e.g. `an-introduction`). The first message in each thread contains a `sha1:` line that giscus uses to find it again, so don't edit or delete that line. If you rename a post's `.md` file, its old comments stay attached to the old name.
- LinkedIn and X cache link previews. After changing a post's title, description or `ogImage`, paste the URL into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh it.

### Moderating comments

Everything happens on GitHub, in the repo's **Discussions** tab. Nothing in this codebase needs to change.

| To… | Do this |
| --- | --- |
| Get notified of new comments | On the repo page: **Watch → Custom → Discussions**. Notifications go wherever your GitHub notification settings send them. |
| Hide a comment (it stays on record, collapsed with a reason) | Open the post's discussion, then on the comment choose **… → Hide** and pick a reason (spam, abuse, off-topic…). |
| Edit or delete a comment | Choose **… → Edit** or **… → Delete** on the comment. Edits show an "edited" history. |
| Close comments on one post | Open its discussion and choose **Lock conversation** in the right sidebar. The giscus box on the post then becomes read-only. Unlock it the same way. |
| Wipe a post's thread completely | Choose **Delete discussion** in the discussion's sidebar. The next comment on the post starts a fresh thread. |
| Ban someone | On their GitHub profile choose **Block or report → Block user**. Blocked users can't comment on your repos. |
| Stop a pile-on or spam wave | Go to **Settings → Moderation options → Interaction limits** and temporarily limit interactions (24 hours to 6 months) to prior contributors or collaborators. |
| Review content readers reported | Turn on **Settings → Moderation options → Reported content**, then check the list there. |

Keep the **Comments** category in the **Announcement** format (**Discussions → Categories → edit**). That way only you and giscus can open new threads, and readers can only reply under a post.

## Project layout

```text
src/
  content/posts/        Markdown posts (+ images/<post-name>/)
  content.config.ts     post front-matter schema
  pages/                index, about/ (résumé), posts/[slug], 404, rss.xml
  layouts/              BaseLayout (analytics TODO lives here), PostLayout
  components/           BaseHead (SEO/OG/Twitter tags), SiteHeader, SiteFooter,
                        ShareButtons, Comments (giscus, lazy-loaded)
  consts.ts             site title/author + GISCUS comment settings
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

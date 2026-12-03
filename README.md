# They Call Me Patti — mikey-p-codes.github.io

Personal blog and résumé for Michael Pattison, built as plain static HTML styled with Tailwind CSS and hosted directly on GitHub Pages.

## Structure

```text
.
├── index.html          # Blog landing page & recent writing list
├── about/
│   └── index.html      # Clean, print-friendly résumé (About & Résumé)
├── posts/
│   └── example.html    # Starter draft scaffolding (noindex, unpublished)
├── 404.html            # Branded GitHub Pages 404 page
├── src/
│   └── input.css       # Tailwind source, design tokens & print rules
├── css/
│   └── site.css        # Generated Tailwind output (do not hand-edit)
├── tailwind.config.js  # Theme tokens & HTML content globs
├── sitemap.xml         # Hand-maintained sitemap (published pages only)
├── robots.txt          # Crawler rules & sitemap pointer
├── package.json
└── package-lock.json   # Intentionally committed for reproducible CSS builds
images/              # Per-post screenshot folders - see images/README.md (empty dirs are not committed; they appear with the first image)
```

## Local development & preview

Install dependencies and build `css/site.css`:

```bash
npm install
npm run build
```

While editing HTML or `src/input.css`, run Tailwind in watch mode:

```bash
npm run watch
```

To preview locally (including root-relative paths on `404.html`), serve the repo root with any static HTTP server:

```bash
npx --yes serve .
# or: python -m http.server 8000
```

> **Note:** Never hand-edit `css/site.css`. It is compiled from `src/input.css` and `tailwind.config.js` and committed alongside HTML changes so GitHub Pages can serve the site directly with no CI build step.

## Writing & publishing a post

1. Copy `posts/example.html` to `posts/<slug>.html`.
2. Set the page `<title>` using the format `<Post title> | They Call Me Patti` and update `<meta name="description">`.
3. Keep `<meta name="robots" content="noindex" />` and the `Draft` chip in place while drafting.
4. When ready to publish:
   - Remove `<meta name="robots" content="noindex" />`, the `Draft` badge, and the placeholder notice box.
   - Update the header brand suffix (e.g., drop `Draft`) and replace the placeholder sections with your writeup (HackTheBox solve notes, current events, or field notes).
   - Add a card linking to `posts/<slug>.html` to the `<ol>` inside the **Recent writing** section of `index.html` (and remove the example draft card once your first real post is live).
   - Add the new `<url>` entry (`https://mikey-p-codes.github.io/posts/<slug>.html`) to `sitemap.xml` and bump `<lastmod>` on both the new entry and the homepage.
   - Run `npm run build` so any new Tailwind utility classes are compiled into `css/site.css`, then commit the HTML, `sitemap.xml`, and `css/site.css` together.

### Empty-state fallback (Recent writing)

If the post list in `index.html` ever has zero entries, replace the `<ol>` inside `<section aria-label="Recent writing">` with a single dashed container (`border border-dashed hairline rounded-lg px-6 py-5`) noting that no posts are published yet and linking to `about/index.html`.

## Images & screenshots

Screenshots live in per-post folders under `images/posts/<slug>/` and are referenced from posts with relative paths like `../images/posts/example/fooothold.png` (from root pages, use `images/...` directly). No build step is needed for the images themselves; run `npm run build` after any Tailwind class additions so new classes land in `css/site.css` before you push.

Quick rules - full detail, figure snippet and checklist live in [images/README.md](images/README.md):

- Resize to ~1600px max; prefer WebP (or JPEG for dense shots) over large PNGs before committing.
- Always include meaningful alt text, plus `loading="lazy"` and an explicit `w-full h-auto` style so pages don't jump while images load.
- Confirm paths resolve in a local preview (`npx serve .`) before pushing - broken image links 404 silently on Pages otherwise.
- Public site: redact personal data out of captures before committing them.

## Notes

- **`about/index.html` (Résumé):** Includes `@media print` token overrides and `.no-print` chrome classes so the page prints cleanly to PDF from the browser. Review contact details before publishing changes.
- **Custom domain:** `sitemap.xml` and `robots.txt` point to `https://mikey-p-codes.github.io/`. If you later attach a custom domain via `CNAME`, update those URLs to match.
- **Lockfile:** `package-lock.json` is intentionally tracked (only `node_modules/` is ignored in `.gitignore`) to keep Tailwind builds reproducible across machines.

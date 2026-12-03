# Images & screenshots

How images are wired into this site. GitHub Pages serves these as static files - no build step needed for the images themselves, but do run `npm run build` after any Tailwind class additions (see main README).

## Layout

```text
images/
  posts/
    <slug>/        # screenshots belonging to one post
      fooothold.png
      proof.webp
```

- One folder per post, named after the post (`posts/<slug>.html`).
- Flat `images/<file>` is fine for few-off images (e.g. a favicon or About page figure) - prefer the per-post layout once you have several screenshots in one writeup.
- Reference from posts with relative paths: `../images/posts/<slug>/fooothold.png`. From root pages use `images/...` directly (same pattern as `css/site.css`).
- Git does not track empty directories, so a per-post folder only appears in commits once the first real image lands - create it when you add the screenshot, not beforehand.

## Sizing rules (before committing anything binary)

- Resize to ~1600px wide max; your `max-w-3xl` article column never renders them larger anyway.
- Prefer WebP for dense/photographic content, JPEG where that beats PNG, and keep sharp UI screenshots as PNG (or crisp WebP) only when the edges matter. A large PNG is often 60-80% smaller as WebP - check both before committing.
- Keep originals locally but don't necessarily commit them; git history grows forever.
- Public site: make sure no real personal data (names, networks, internal URLs) is baked into a capture you publish. Redact or crop first.

## Figure pattern in posts

Use this shape - it reuses your existing design tokens instead of inventing new styles:

```html
<figure class="my-8 border hairline rounded-lg overflow-hidden">
  <img src="../images/posts/example/fooothold.png" alt="What the image shows, e.g. Nmap output after the initial scan" loading="lazy" decoding="async" class="w-full h-auto block" />
  <figcaption class="px-5 py-3 border-t hairline font-mono text-[0.7rem] tracking-normal normal-case text-mut leading-relaxed">Fig 1 - Nmap output after the initial scan</figcaption>
</figure>
```

- `alt` describes what the image shows, not "screenshot". It is also your accessibility story and helps search engines understand the page.
- `loading="lazy"` + `decoding="async"` keeps the article snappy; `w-full h-auto` prevents layout jumps while images load.
- The caption line uses your existing tokens (`hairline`, `text-mut`, mono type) so it reads as part of the design rather than an afterthought.

## Checklist per screenshot

1. Place file under `images/posts/<slug>/` (create the folder on first use).
2. Confirm relative path resolves in a local preview before pushing: `npx serve .` then open the post.
3. If you added any new Tailwind classes to the HTML, run `npm run build` and commit `css/site.css` alongside the HTML + images.
4. Commit HTML, image(s) and regenerated `css/site.css` together.

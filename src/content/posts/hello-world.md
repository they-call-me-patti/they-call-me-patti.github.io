---
# ── Front matter: everything between the two --- lines ──────────────────────
# title        → the big headline at the top of the post, the browser tab and social cards
title: "Hello, World"
# description  → the italic line under the title, the homepage card, RSS and search results
description: "A sample post showing how every Markdown element looks in the False Positive template."
# pubDate      → shown under the description and used to sort the homepage (YYYY-MM-DD)
pubDate: 2026-12-03
# updatedDate  → optional; adds "· Updated <date>" next to the publish date
updatedDate: 2026-12-04
# tags         → the gold label above the title; the first one also shows on the homepage card
tags: ["field-notes", "example"]
# ogImage      → optional social-card image (relative path, ideally 1200x630); omit to use the site default
# ogImage: images/hello-world/sample-screenshot.png
# pinned       → optional; true keeps the post at the top of the homepage (newest pinned first)
# pinned: true
# draft        → true = only visible in `npm run dev`; set to false to publish
draft: true
---

<!-- ── Body: everything below the front matter is the post content ─────────────
     The title above is already rendered as the page heading, so start with ##. -->

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud **exercitation ullamco** laboris nisi ut aliquip ex ea commodo consequat. Here's [a link to the résumé](/about/) and an [external link](https://astro.build).

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Inline code looks like `nmap -sC -sV 10.10.11.42`.

## Section heading (h2)

Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.

### Sub-heading (h3)

An unordered list:

- Enumeration: lorem ipsum dolor sit amet
- Foothold: consectetur adipiscing elit
- Privilege escalation: sed do eiusmod tempor
  - Nested item: ut labore et dolore

And an ordered one:

1. Praesent dapibus, neque id cursus faucibus
2. Tortor neque egestas augue, eu vulputate magna eros eu erat
3. Aliquam erat volutpat

## Code blocks

Fenced code blocks get syntax highlighting. Put the language after the opening backticks:

```bash
# Initial scan
nmap -sC -sV -oA scans/initial 10.10.11.42

# Directory brute force
feroxbuster -u http://target.htb -w /usr/share/wordlists/dirb/common.txt
```

```python
import requests

def check(url: str) -> bool:
    """Lorem ipsum: return True if the endpoint answers."""
    return requests.get(url, timeout=5).ok
```

## Quotes and callouts

> Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada.
>
> — Someone quotable

Start a blockquote with `[!type]` to turn it into a callout — same syntax as Obsidian (and GitHub's five alerts). Capitalization doesn't matter.

Types: `note`, `info`, `todo`, `abstract` (`summary`, `tldr`), `tip` (`hint`), `important`, `success` (`check`, `done`), `question` (`help`, `faq`), `warning` (`attention`), `caution`, `failure` (`fail`, `missing`), `danger` (`error`), `bug`, `example`, `quote` (`cite`). Anything else gets the note style.

Text after the marker becomes the title; add `-` (collapsed) or `+` (open) to make it foldable:

> [!tip] Use nmap's `-sV` flag
> A custom title replaces the default type name.

> [!success] Flag captured

> [!faq]- Click to expand — is this legal?
> Only against systems you're authorized to test. Foldable callouts are handy for CTF spoilers.

> [!example]+ Starts open
> Click the title to collapse it.
>
> > [!bug] Nested callouts work too
> > Just add another `>`.

The five GitHub alert types:

> [!NOTE]
> Lorem ipsum dolor sit amet — useful background the reader might skim past.

> [!TIP]
> Consectetur adipiscing elit: a shortcut or better way to do the thing.

> [!IMPORTANT]
> Vivamus lacinia odio — something the reader needs to know to succeed.

> [!WARNING]
> Cras venenatis euismod — **don't** run this against production.

> [!CAUTION]
> Malesuada fames — this can break things or have consequences.

## Images

Paste or drag an image into this file in VS Code and it's copied to `images/hello-world/` with the link written for you. The line in *italics* right under it works as a caption:

![A sample terminal screenshot placeholder](images/hello-world/sample-screenshot.png)
*Fig 1 — Lorem ipsum caption describing the screenshot.*

## Tables

| Port | Service | Notes                  |
| ---- | ------- | ---------------------- |
| 22   | SSH     | OpenSSH 9.6, lorem     |
| 80   | HTTP    | nginx, redirects to 443 |
| 443  | HTTPS   | ipsum dolor sit amet   |

---

## Wrapping up

Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet.

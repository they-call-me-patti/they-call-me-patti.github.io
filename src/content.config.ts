import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // One Markdown file per post. The file name (minus .md) becomes the URL slug:
  // src/content/posts/an-introduction.md -> /posts/an-introduction.html
  loader: glob({ base: './src/content/posts', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      // Path relative to the post, e.g. images/my-post/cover.png (ideally 1200x630).
      ogImage: image().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      // Keep this post at the top of the homepage regardless of date.
      pinned: z.boolean().default(false),
    }),
});

export const collections = { posts };

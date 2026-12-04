import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts are included only in `astro dev`. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Pinned posts first (newest pinned first), then the rest by date. For the homepage only. */
export const pinnedFirst = (posts: Post[]): Post[] =>
  [...posts].sort((a, b) => Number(b.data.pinned) - Number(a.data.pinned));

export const postUrl =(post: Post) => `/posts/${post.id}.html`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });

export const formatTag = (tag: string) => tag.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * URL-safe, case-insensitive key for a tag: "AI", "ai" and "Ai" all become "ai";
 * "Field Notes" and "field-notes" both become "field-notes".
 */
export const tagSlug = (tag: string) =>
  tag.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export const tagUrl = (tag: string) => `/tags/${tagSlug(tag)}.html`;

export interface TagGroup {
  slug: string;
  label: string;
  posts: Post[];
}

/** Every tag used by the given posts, grouped case-insensitively, most-used first. */
export function groupByTag(posts: Post[]): TagGroup[] {
  const groups = new Map<string, TagGroup>();
  for (const post of posts) {
    for (const tag of new Set(post.data.tags.map(tagSlug))) {
      if (!tag) continue;
      const original = post.data.tags.find((t) => tagSlug(t) === tag)!;
      const group = groups.get(tag) ?? { slug: tag, label: formatTag(original), posts: [] };
      group.posts.push(post);
      groups.set(tag, group);
    }
  }
  return [...groups.values()].sort((a, b) => b.posts.length - a.posts.length || a.label.localeCompare(b.label));
}

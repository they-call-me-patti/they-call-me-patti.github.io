export const SITE_TITLE = 'False Positive';
export const SITE_AUTHOR = 'Michael Pattison';
export const SITE_DESCRIPTION =
  'Notes on security presales, solutions engineering and AI tooling from Michael Pattison — Metro Detroit, MI.';
export const SITE_EMAIL = 'michael@0xpatti.dev';

/**
 * Giscus comments (GitHub Discussions). Get the IDs from https://giscus.app
 * after enabling Discussions on the repo and installing the giscus app.
 * Until `categoryId` is filled in, the comments section is not rendered.
 */
export const GISCUS = {
  repo: 'they-call-me-patti/they-call-me-patti.github.io',
  repoId: 'R_kgDOPgHhzg',
  category: 'Comments',
  categoryId: 'DIC_kwDOPgHhzs4DNtz0',
  // The site is dark-only; transparent_dark lets the page background show through.
  theme: 'transparent_dark',
} as const;

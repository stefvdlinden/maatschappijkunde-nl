// Pages whose content is identical to another page. They stay reachable on their own URL,
// but declare the primary page as canonical and are left out of the sitemap.
// Used by the layout (rel=canonical, og:url) and by scripts/postbuild-seo.mjs (sitemap).
export const canonicalOverrides = {};

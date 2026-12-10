// Site identity — can be overridden with environment variables in Vercel.
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Myanmar Economic Insights';
export const SITE_SHORT = process.env.NEXT_PUBLIC_SITE_SHORT || 'MEI';
export const SITE_ALT_NAME = process.env.NEXT_PUBLIC_SITE_ALT_NAME || 'Burma/Myanmar EI';
export const SITE_TAGLINE =
  process.env.NEXT_PUBLIC_SITE_TAGLINE || 'Daily and weekly tracking of prices, trade, business, money and the conflict economy.';

/** Public address, used for the sitemap, robots.txt and language links for search engines. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.myanmareconomicinsights.com').replace(/\/$/, '');

/** Search-engine ownership tokens (from Google Search Console / Bing Webmaster Tools). Not secrets. */
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '7oGrGJSByoZbiTGK5xhxhdte98gXxjZFb8XCy7Ojlas';
export const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || '';

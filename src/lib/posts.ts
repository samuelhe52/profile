import type { Lang } from '../i18n';

export interface Post {
  title: string;
  href: string;
  date: Date;
}

const FEEDS: Record<Lang, string> = {
  en: 'https://blog.konakona.dev/en/rss.xml',
  zh: 'https://blog.konakona.dev/rss.xml',
};

const decode = (text: string) =>
  text
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&amp;/g, '&')
    .trim();

const tag = (item: string, name: string) =>
  decode(item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? '');

/** Posts in a blog folder, such as course notes: /posts/<folder>/<post>/. */
const inFolder = (href: string) => /\/posts\/[^/]+\/[^/]/.test(href);

/** Parses the posts outside folders from a feed, newest first, at build time and in the browser. */
export const parseFeed = (xml: string): Post[] =>
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item]) => ({
      title: tag(item, 'title'),
      href: tag(item, 'link'),
      date: new Date(tag(item, 'pubDate')),
    }))
    .filter(
      (p) =>
        p.title && p.href.startsWith('https://') && !inFolder(p.href) && !isNaN(p.date.getTime()),
    );

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Reads the posts from the blog's RSS feed at build time. The browser
 * refreshes the list later, so this is what visitors see until then. A failed
 * fetch must not break the build; the page then shows only a link to the blog.
 */
export async function blogPosts(lang: Lang): Promise<Post[]> {
  try {
    const res = await fetch(FEEDS[lang], { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseFeed(await res.text());
  } catch (err) {
    console.warn(`[posts] Could not read ${FEEDS[lang]}: ${err}`);
    return [];
  }
}

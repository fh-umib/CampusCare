/**
 * Reads the public feed of umib.net. Only the title, a short summary, the date, the faculties and the
 * link are kept: no photo, no full text and no author name.
 */

export type UmibNewsItem = {
  id: string;
  title: string;
  /** Empty when umib.net gives no summary of its own. */
  summary: string;
  url: string;
  publishedAt: string;
  /** Empty means the whole university. */
  faculties: string[];
};

const SUMMARY_LENGTH = 220;
const FACULTY = /^Fakulteti\s/;
const named: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' };

function decode(text: string) {
  return text.replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (match, decimal?: string, hex?: string, name?: string) => {
    if (name) return named[name.toLowerCase()] ?? match;
    const code = decimal ? Number.parseInt(decimal, 10) : Number.parseInt(hex!, 16);
    return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff) ? String.fromCodePoint(code) : '';
  });
}

/** What the tag holds, without CDATA. Plain XML text is decoded once, CDATA is left as it is. */
function field(item: string, tag: string) {
  const raw = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`).exec(item)?.[1].trim() ?? '';
  const cdata = /^<!\[CDATA\[([\s\S]*?)\]\]>$/.exec(raw);
  return cdata ? cdata[1] : decode(raw);
}

const plainText = (html: string) => decode(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

function summaryOf(description: string) {
  // WordPress adds "The post … appeared first on …" to every item. For many items it is the only text.
  const text = plainText(description).replace(/\s*The post .* appeared first on .*$/, '').replace(/\s*\[(?:…|\.\.\.)\]$/, '…');
  if (text.length <= SUMMARY_LENGTH) return text;
  return `${text.slice(0, SUMMARY_LENGTH).replace(/\s+\S*$/, '').replace(/[\s,.;:–-]+$/, '')}…`;
}

/** Only pages of umib.net over https, without the tracking part of the link. */
function cleanUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || !/^(www\.)?umib\.net$/.test(url.hostname) || url.port || url.username || url.password) return null;
    for (const key of [...url.searchParams.keys()]) if (key.startsWith('utm_')) url.searchParams.delete(key);
    url.hash = '';
    return url.toString();
  } catch {
    return null;
  }
}

/** The number WordPress gives each post. It stays the same when the title, the text or the link changes. */
const postId = (guid: string) => /[?&]p=(\d+)/.exec(guid)?.[1] ?? null;

export function parseFeed(xml: string): UmibNewsItem[] {
  if (!/<rss[\s>]/.test(xml)) throw new Error('The answer from umib.net is not a feed.');
  const items = new Map<string, UmibNewsItem>();
  for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const title = plainText(field(item, 'title'));
    const url = cleanUrl(field(item, 'link'));
    const published = new Date(field(item, 'pubDate'));
    if (!title || !url || Number.isNaN(published.getTime())) continue;
    const id = postId(field(item, 'guid')) ?? url;
    if (items.has(id)) continue;
    const faculties = [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map(([tag]) => plainText(field(tag, 'category'))).filter((name) => FACULTY.test(name));
    items.set(id, { id, title, summary: summaryOf(field(item, 'description')), url, publishedAt: published.toISOString(), faculties: [...new Set(faculties)].sort((a, b) => a.localeCompare(b, 'sq')) });
  }
  return [...items.values()].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

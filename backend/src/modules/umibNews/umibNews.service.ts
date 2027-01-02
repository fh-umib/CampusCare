import { AppError } from '../../utils/httpError.js';
import { logger } from '../../utils/logger.js';
import { parseFeed, type UmibNewsItem } from './umibNews.feed.js';

export const FEED_URL = 'https://umib.net/feed/';
const FRESH_MS = 30 * 60_000;
/** After a failure, umib.net is left alone for this long, so readers do not wait for it every time. */
const RETRY_MS = 5 * 60_000;
const TIMEOUT_MS = 8_000;
const MAX_LENGTH = 2_000_000;

export type UmibNews = {
  items: UmibNewsItem[];
  /** When umib.net last answered. */
  fetchedAt: string;
  /** True when umib.net did not answer now and these are the last ones we have. */
  stale: boolean;
};

async function download() {
  const response = await fetch(FEED_URL, { headers: { Accept: 'application/rss+xml', 'User-Agent': 'CampusCare' }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`umib.net answered ${response.status}.`);
  const text = await response.text();
  if (text.length > MAX_LENGTH) throw new Error('The feed of umib.net is too large.');
  return text;
}

/**
 * Keeps the last good list in memory and asks umib.net again only when a reader comes and the list is old.
 * So it needs no table and no timer. Many readers at once cause one request.
 */
export function createUmibNewsService(load: () => Promise<string> = download, now: () => number = Date.now) {
  let last: { items: UmibNewsItem[]; at: number } | null = null;
  let failedAt: number | null = null;
  let running: Promise<void> | null = null;

  async function refresh() {
    try {
      const items = parseFeed(await load());
      // A feed without a single item is a fault at the source, not news: keep what we have.
      if (!items.length) throw new Error('The feed of umib.net is empty.');
      last = { items, at: now() };
      failedAt = null;
    } catch (error) {
      failedAt = now();
      logger.warn('umib_news_failed', { reason: error instanceof Error ? error.message : 'unknown' });
    }
  }

  return {
    list: async (): Promise<UmibNews> => {
      const old = !last || now() - last.at >= FRESH_MS;
      const resting = failedAt !== null && now() - failedAt < RETRY_MS;
      if (old && !resting) await (running ??= refresh().finally(() => { running = null; }));
      if (!last) throw new AppError(503, 'umib.net is not answering. Try again in a few minutes.', [], 'UMIB_NEWS_UNAVAILABLE');
      return { items: last.items, fetchedAt: new Date(last.at).toISOString(), stale: failedAt !== null };
    }
  };
}

export const umibNewsService = createUmibNewsService();

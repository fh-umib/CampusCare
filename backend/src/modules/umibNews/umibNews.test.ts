import assert from 'node:assert/strict';
import test from 'node:test';
import { parseFeed } from './umibNews.feed.js';
import { createUmibNewsService } from './umibNews.service.js';

// Invented items, in the same form as the feed of umib.net.
type Sample = { id?: number; title?: string; link?: string; date?: string; categories?: string[]; description?: string };
const item = ({ id = 1, title = 'Titulli', link = `https://umib.net/njoftimi-${id}/?utm_source=rss&#038;utm_medium=rss`, date = 'Mon, 21 Dec 2026 12:29:47 +0000', categories = ['Lajme'], description = '' }: Sample = {}) => `<item>
  <title>${title}</title><link>${link}</link><dc:creator><![CDATA[Emri Mbiemri]]></dc:creator><pubDate>${date}</pubDate>
  ${categories.map((name) => `<category><![CDATA[${name}]]></category>`).join('')}
  <guid isPermaLink="false">https://umib.net/?p=${id}</guid>
  <description><![CDATA[${description}<p>The post <a href="https://umib.net/x">${title}</a> appeared first on <a href="https://umib.net">UIBM</a>.</p>]]></description>
  <content:encoded><![CDATA[<p>Teksti i plotë</p>]]></content:encoded></item>`;
const feed = (...items: string[]) => `<?xml version="1.0"?><rss version="2.0"><channel><title>UIBM</title>${items.join('')}</channel></rss>`;

test('keeps title, summary, date, faculties and a clean link, and nothing else', () => {
  const [news] = parseFeed(feed(item({
    title: 'Thirrje p&#235;r &#8220;praktik&#235;&#8221; &amp; bursa',
    categories: ['Lajme', 'Fakulteti Juridik', 'Fakulteti Ekonomik', 'erasmus'],
    description: '<a href="https://umib.net/x"><img src="https://umib.net/foto.jpg" alt="foto" /></a><p>Afati &#235;sht&#235; <strong>i hapur</strong> [&#8230;]</p>'
  })));
  assert.deepEqual(news, {
    id: '1', title: 'Thirrje për “praktikë” & bursa', summary: 'Afati është i hapur…', url: 'https://umib.net/njoftimi-1/',
    publishedAt: '2026-12-21T12:29:47.000Z', faculties: ['Fakulteti Ekonomik', 'Fakulteti Juridik']
  });
  assert.doesNotMatch(JSON.stringify(news), /foto|Emri Mbiemri|Teksti i plotë|utm_/);
});

test('the automatic WordPress sentence is not a summary', () => {
  assert.equal(parseFeed(feed(item()))[0].summary, '');
});

test('a long summary is cut at a word', () => {
  const { summary } = parseFeed(feed(item({ description: `<p>${'fjala '.repeat(80)}</p>` })))[0];
  assert.ok(summary.length <= 221);
  assert.match(summary, /fjala…$/);
});

test('the same post appears once, even when its title and link changed', () => {
  const list = parseFeed(feed(item({ id: 7, title: 'I ri', link: 'https://umib.net/i-ri/' }), item({ id: 7, title: 'I vjetër' }), item({ id: 8 })));
  assert.deepEqual(list.map((news) => news.id).sort(), ['7', '8']);
  assert.equal(list.find((news) => news.id === '7')!.title, 'I ri');
});

test('newest first', () => {
  const list = parseFeed(feed(item({ id: 1, date: 'Mon, 21 Dec 2026 10:00:00 +0000' }), item({ id: 2, date: 'Thu, 24 Dec 2026 10:00:00 +0000' })));
  assert.deepEqual(list.map((news) => news.id), ['2', '1']);
});

test('a link that is not a page of umib.net is left out', () => {
  const links = ['http://umib.net/a/', 'https://umib.net.example.com/a/', 'https://example.com/umib.net', 'javascript:alert(1)', 'https://umib.net@example.com/', ''];
  assert.deepEqual(parseFeed(feed(...links.map((link, index) => item({ id: index + 1, link })))), []);
});

test('a title can not carry tags', () => {
  assert.equal(parseFeed(feed(item({ title: '<![CDATA[Njoftim <script>alert(1)</script>]]>' })))[0].title, 'Njoftim alert(1)');
});

test('a web page instead of a feed is an error', () => {
  assert.throws(() => parseFeed('<html><body>Mirëmbajtje</body></html>'));
});

function setup() {
  const state = { time: Date.parse('2027-01-10T10:00:00Z'), calls: 0, answer: async () => feed(item({ id: 1 })) };
  const service = createUmibNewsService(async () => { state.calls += 1; return state.answer(); }, () => state.time);
  return { state, service, later: (minutes: number) => { state.time += minutes * 60_000; } };
}

test('many readers at once cause one request, and the list is kept for 30 minutes', async () => {
  const { state, service, later } = setup();
  await Promise.all([service.list(), service.list(), service.list()]);
  later(29);
  await service.list();
  assert.equal(state.calls, 1);
  later(2);
  state.answer = async () => feed(item({ id: 2 }), item({ id: 1 }));
  assert.equal((await service.list()).items.length, 2);
  assert.equal(state.calls, 2);
});

test('when umib.net fails, the last list stays with its time, and it is asked again after 5 minutes', async () => {
  const { state, service, later } = setup();
  await service.list();
  later(31);
  const answers = [async () => { throw new Error('timeout'); }, async () => '<html></html>', async () => feed()];
  for (const answer of answers) {
    state.answer = answer;
    const news = await service.list();
    assert.deepEqual([news.stale, news.fetchedAt, news.items.length], [true, '2027-01-10T10:00:00.000Z', 1]);
    const calls = state.calls;
    later(4);
    await service.list();
    assert.equal(state.calls, calls);
    later(2);
  }
  state.answer = async () => feed(item({ id: 2 }));
  const news = await service.list();
  assert.deepEqual([news.stale, news.items[0].id], [false, '2']);
});

test('without any list yet, the answer is 503 and not an empty list', async () => {
  const { state, service } = setup();
  state.answer = async () => { throw new Error('timeout'); };
  await assert.rejects(service.list(), (error: { statusCode?: number; code?: string }) => error.statusCode === 503 && error.code === 'UMIB_NEWS_UNAVAILABLE');
});

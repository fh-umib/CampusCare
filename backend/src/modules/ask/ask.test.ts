import assert from 'node:assert/strict';
import test from 'node:test';
import { answerQuestion, detectIdeas, detectYears } from './ask.match.js';
import { readQuestion } from './ask.routes.js';
import { isCrisis } from './ask.safety.js';
import { facts } from './facts.js';

// A fixed "today" inside the 2026/2027 calendar, so the test never depends on the clock.
const NOW = new Date('2026-12-18T10:00:00Z');
const ask = (question: string) => answerQuestion(question, { includeUnchecked: true, now: NOW });

/**
 * The 20-question test from A4: 14 we know (other words, typos, no ë/ç), 4 we do not
 * know, 2 about the same thing in a year we have no calendar for.
 * Passes only with zero wrong dates and at least 18 of 20 right.
 */
const TWENTY: Array<{ question: string; expect: string | 'unknown' }> = [
  // 14 that we know
  { question: 'Kur paraqiten provimet e janarit?', expect: 'jan-paraqitja' },
  { question: 'kur i paraqes provimet ne janar', expect: 'jan-paraqitja' },
  { question: 'Deri kur mundem me i paraqit provimet e janrit?', expect: 'jan-paraqitja' },
  { question: 'Kur jane provimet e janarit', expect: 'jan-provimet' },
  { question: 'kur del orari i provimeve per janar?', expect: 'jan-orari' },
  { question: 'Kur dalin notat e janarit ne SMU?', expect: 'jan-notat' },
  { question: 'kur fillon semestri veror', expect: 'semestri-veror' },
  { question: 'Kur regjistrohet semestri veror?', expect: 'regjistrimi-veror' },
  { question: 'Kur eshte afati i qershorit?', expect: 'qershor-provimet' },
  { question: 'kur paraqitet provimet e shtatorit', expect: 'shtator-paraqitja' },
  { question: 'Kur aplikoj per transfer ne shkurt?', expect: 'transfer-shkurt-aplikimi' },
  { question: 'Ku i paraqes provimet?', expect: 'smu-paraqitja' },
  { question: 'ku e marr vertetimin e studentit', expect: 'smu-vertetimi' },
  { question: 'Ku e gjej transkripten e notave?', expect: 'smu-transkripta' },
  // 4 that we do not know
  { question: 'A do ta shtyje profesori kolokviumin?', expect: 'unknown' },
  { question: 'Ku eshte orari i ligjeratave?', expect: 'unknown' },
  { question: 'A ka mesim ne festat zyrtare?', expect: 'unknown' },
  { question: 'Sa kushton parkingu te fakulteti?', expect: 'unknown' },
  // 2 about a year we have no calendar for
  { question: 'Kur paraqiten provimet e janarit 2028?', expect: 'unknown' },
  { question: 'Kur jane provimet e qershorit 2026?', expect: 'unknown' }
];

test('the 20-question test: zero wrong dates and at least 18 of 20 right', () => {
  let right = 0;
  const wrong: string[] = [];
  const misses: string[] = [];
  for (const { question, expect } of TWENTY) {
    const result = ask(question);
    const got = result.status === 'found' ? result.facts[0].id : result.status;
    if (got === expect) {
      right += 1;
    } else if (result.status === 'found') {
      // An answer with the wrong fact is a wrong date. That is never allowed.
      wrong.push(`${question} → ${got} (expected ${expect})`);
    } else {
      misses.push(`${question} → ${got} (expected ${expect})`);
    }
  }
  assert.deepEqual(wrong, [], 'wrong answers');
  assert.ok(right >= 18, `only ${right}/20 right. Missed: ${misses.join('; ')}`);
});

test('two similar facts make the student choose instead of guessing', () => {
  const result = ask('Kur paraqiten provimet?');
  assert.equal(result.status, 'choose');
  assert.ok(result.facts.length >= 2 && result.facts.length <= 4);
  assert.ok(result.facts.every((fact) => fact.id.endsWith('paraqitja')));
});

test('FIMK achievements: the list, each one by name, and nothing invented', () => {
  const cases: Array<[string, string]> = [
    ['Çfarë kanë fituar studentët e FIMK-së?', 'fimk-arritjet'],
    ['cilat gara i ka fitu fakulteti', 'fimk-arritjet'],
    ['Cka fitoi FIMK ne SheSafe?', 'fimk-shesafe'],
    ['sheild hackathon', 'fimk-shesafe'],
    ['Kosovo AI hackathon', 'fimk-kosovo-ai'],
    ['hakatoni i KRU Mitrovica', 'fimk-kru'],
    ['kosovo cyber challenge', 'fimk-cyber'],
    ['robot humanoid healthcare', 'fimk-healthcare']
  ];
  for (const [question, id] of cases) {
    const result = ask(question);
    assert.equal(result.status, 'found', question);
    assert.equal(result.facts[0].id, id, question);
  }
  // Words that look similar but mean something else.
  for (const question of ['Sa është çmimi i parkingut?', 'Ai nuk erdhi në provim', 'Kush e themeloi UMIB-in?', 'Ku është salla S105?']) {
    assert.equal(ask(question).status === 'found' && ask(question).facts[0].id.startsWith('fimk'), false, question);
  }
  // No calendar or history we do not have: these stay "Nuk e di".
  assert.equal(ask('Kush e themeloi UMIB-in?').status, 'unknown');
  assert.equal(ask('Ku është salla S105?').status, 'unknown');
});

test('look-alike words do not give a wrong fact', () => {
  for (const question of ['Sa kushton parkingu?', 'Kur jane pushimet e dimrit?', 'A mund ta ndrroj drejtimin?']) {
    assert.equal(ask(question).status, 'unknown', question);
  }
});

test('a crisis question gets help, never a fact', () => {
  assert.deepEqual(ask('nuk dua me jetu me, kur jane provimet e janarit'), { status: 'help', facts: [] });
  assert.equal(ask('I want to kill myself').status, 'help');
  assert.equal(isCrisis('Dua të vdes'), true);
  assert.equal(isCrisis('Kur vdes afati i paraqitjes?'), false);
  // Written without ë, the most common way (Flutura's review of #40).
  assert.equal(isCrisis('po mendoj per vetvrasje'), true);
  assert.equal(isCrisis('VETVRASJE'), true);
  assert.equal(isCrisis('dua me u vetvra'), true);
  assert.equal(isCrisis('po e lendoj vetveten'), true);
  assert.equal(isCrisis('vetlendim'), true);
  assert.equal(ask('po mendoj per vetvrasje').status, 'help');
});

test('unchecked facts are never served unless asked for', () => {
  // T6: the calendar facts are checked; the SMU paths are not yet. Other sources keep their own state.
  const calendar = facts.filter((fact) => fact.sourceName.startsWith('Kalendari akademik'));
  const smu = facts.filter((fact) => fact.id.startsWith('smu-'));
  assert.ok(calendar.length >= 29 && calendar.every((fact) => fact.checked === true));
  assert.ok(smu.length === 7 && smu.every((fact) => fact.checked === false));
  assert.deepEqual(answerQuestion('Ku e marr vërtetimin?', { now: NOW }), { status: 'unknown', facts: [] });
  assert.equal(answerQuestion('Ku e marr vërtetimin?', { includeUnchecked: true, now: NOW }).status, 'found');
});

test('checked calendar facts are served in production mode', () => {
  const result = answerQuestion('Kur paraqiten provimet e janarit?', { now: NOW });
  assert.equal(result.status, 'found');
  assert.match(result.facts[0].answer, /19\.01\.2027/);
});

test('facts past their validity are not served', () => {
  const later = new Date('2027-10-01T10:00:00Z');
  assert.equal(answerQuestion('Kur jane provimet e janarit', { includeUnchecked: true, now: later }).status, 'unknown');
});

test('every answer carries its source, version and validity', () => {
  for (const fact of facts) {
    assert.ok(fact.answer && fact.sourceName && fact.sourceUrl.startsWith('https://') && fact.sourceVersion, fact.id);
    assert.match(fact.validUntil, /^\d{4}-\d{2}-\d{2}$/, fact.id);
    assert.ok(fact.tags.length && fact.tags.every((set) => set.length), fact.id);
  }
  assert.equal(new Set(facts.map((fact) => fact.id)).size, facts.length, 'fact ids are unique');
});

test('every fact answers its own example question', () => {
  for (const fact of facts) {
    const result = ask(fact.question);
    assert.ok(
      result.facts.some((item) => item.id === fact.id),
      `${fact.id}: "${fact.question}" → ${result.status} ${result.facts.map((item) => item.id).join(',')}`
    );
  }
});

test('ideas and years are read from the question', () => {
  assert.ok(detectIdeas('Kur paraqiten provimet e janarit?').has('paraqit'));
  assert.ok(detectIdeas('provmet e janrit').has('janar'));
  assert.deepEqual([...detectYears('viti akademik 2026/27')], [2026, 2027]);
});

test('the question must be short text', () => {
  assert.equal(readQuestion({ question: '  Kur?  ' }), 'Kur?');
  assert.throws(() => readQuestion({ question: '' }));
  assert.throws(() => readQuestion({}));
  assert.throws(() => readQuestion({ question: 'a'.repeat(301) }));
});

test('every example question on /pyet is answered in production, without unchecked facts', async () => {
  const { readFile } = await import('node:fs/promises');
  const page = await readFile(new URL('../../../../frontend/src/pages/AskPage.tsx', import.meta.url), 'utf8');
  const list = page.match(/const EXAMPLES = \[([^\]]*)\]/)?.[1] ?? '';
  const examples = [...list.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.ok(examples.length > 0, 'EXAMPLES not found in AskPage.tsx');
  for (const example of examples) assert.equal(answerQuestion(example, { now: NOW }).status, 'found', example);
});

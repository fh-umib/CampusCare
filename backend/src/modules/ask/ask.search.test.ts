import assert from 'node:assert/strict';
import test from 'node:test';
import { answerQuestion } from './ask.match.js';
import { answerWithDocuments, searchDocuments } from './ask.search.js';
import { documents } from './documents.js';

// A fixed "today", so the test never depends on the clock.
const NOW = new Date('2026-12-27T10:00:00Z');
const REGULATION = 'rregullorja-bursat-2021';
const CALL = 'konkursi-bursat-2026';
// The documents as they will be in production after the second check.
const approved = documents.map((document) => ({ ...document, checked: true }));
const ask = (question: string) => answerWithDocuments(question, { includeUnchecked: true, now: NOW });

test('a question finds the right part of the documents', () => {
  const cases: Array<[question: string, ids: string[]]> = [
    ['Cilat dokumente më duhen për bursë?', [`${CALL}/pika-3`]],
    ['Ku i dorëzoj dokumentet për bursë?', [`${CALL}/afati`]],
    ['Cilat janë kushtet për të aplikuar për bursë?', [`${CALL}/pika-2`, `${REGULATION}/neni-4`]],
    ['sa mesatarja dyhet per burse ne fimk bachelor', [`${CALL}/pika-2`, `${REGULATION}/neni-4`]],
    ['A mundem me aplikuar për bursë në vitin e parë?', [`${CALL}/pika-2`, `${REGULATION}/neni-4`]],
    ['Sa para është bursa?', [`${CALL}/pika-4`, `${REGULATION}/neni-3`]],
    ['Bursa është ende e hapur, a po?', [`${CALL}/afati`]],
    ['Kur aplikohet për bursë?', [`${CALL}/afati`, `${REGULATION}/neni-6`]],
    ['sa dit kam me u anku per burse', [`${REGULATION}/neni-6`]],
    ['Kush është në komisionin për bursa?', [`${REGULATION}/neni-7`]],
    ['Kur shpallet konkursi për bursa?', [`${REGULATION}/neni-9`]],
    ['Kur hapet bursa?', [`${REGULATION}/neni-9`]],
    ['Kur mbyllet konkursi për bursa?', [`${CALL}/afati`]],
    ['Sa ditë zgjat konkursi për bursa?', [`${CALL}/afati`, `${REGULATION}/neni-6`]],
    ['Ku e gjej deklaratën nën betim për bursë?', [`${CALL}/afati`]],
    ['Kush e nënshkruan deklaratën për bursë?', [`${CALL}/pika-3`, `${REGULATION}/neni-5`]],
    ['A kanë bursë studentët e rregullt?', [`${CALL}/pika-2`, `${REGULATION}/neni-4`]],
    // "Përsëritur" starts like "përse" (why), and that rule must not block it.
    ['E kam përsërit vitin, a marr bursë?', [`${CALL}/pika-2`, `${REGULATION}/neni-4`]],
    ['Kush e ka të drejtën e bursës?', [`${CALL}/pika-2`, `${REGULATION}/neni-4`]],
    ['Çka duhet me dorëzu për bursë?', [`${CALL}/pika-3`]],
    ['Kur skadon afati për bursë?', [`${CALL}/afati`]],
    ['sa kohe kam me u anku per burse', [`${REGULATION}/neni-6`]],
    ['sa mesatare lypet per burse', [`${CALL}/pika-2`, `${REGULATION}/neni-4`]],
    ['Kur dalin rezultatet e bursës?', [`${REGULATION}/neni-6`]],
    ['A lejohet bursa nëse jam i dënuar?', [`${REGULATION}/neni-5`]],
    ['A guxoj me pas provime të mbetura për bursë?', [`${CALL}/pika-2`, `${REGULATION}/neni-4`]],
    ['A e marr bursën nëse kam masë disiplinore?', [`${REGULATION}/neni-5`]]
  ];
  for (const [question, ids] of cases) {
    const result = ask(question);
    assert.equal(result.status, 'document', question);
    assert.deepEqual(result.passages.map((passage) => passage.id), ids, question);
  }
});

test('the marked points are the ones for the faculty and level in the question', () => {
  const marked = (question: string) => ask(question).passages.flatMap((passage) => passage.matches.map((index) => passage.text[index].split(' ')[0]));
  assert.deepEqual(marked('Sa mesatare më duhet për bursë në FIMK, bachelor?'), ['8.0', '4.5.1']);
  assert.deepEqual(marked('Sa mesatare i duhet studentit të masterit në FIMK për bursë?'), ['8.5', '4.5.3']);
  assert.deepEqual(marked('Sa mesatare duhet për bursë në bachelor te Ekonomiku?'), ['9.00', '4.5.2']);
});

test('master students of Law, Economics and Education get the regulation, apart from the call (#101)', () => {
  for (const faculty of ['Juridik', 'Ekonomik', 'Edukim']) {
    const { passages } = ask(`Sa mesatare duhet për bursë në master, ${faculty}?`);
    assert.deepEqual(passages.map((passage) => passage.id), [`${REGULATION}/neni-4`], faculty);
    assert.match(passages[0].text[passages[0].matches[0]], /^4\.5\.4 .*9\.00/);
    assert.match(passages[0].notes.join(' '), /Konkursi i 17\.11\.2026 nuk e përmend, prandaj pyete fakultetin/);
  }
  assert.equal(ask('Sa mesatare duhet për bursë në Juridik?').passages[1].notes.length, 1);
  assert.deepEqual(ask('Sa mesatare duhet për bursë në master, FIMK?').passages[1].notes, []);
  assert.deepEqual(ask('Me mesatare 7.5 e marr bursën në FIMK?').passages[1].notes, []);
});

test('what the documents do not say stays "Nuk e di"', () => {
  for (const question of [
    'Sa studentë do ta marrin bursën vitin tjetër?',
    'Sa studentë i plotësojnë kushtet për bursë?',
    'Kur hapet konkursi i ardhshëm për bursa?',
    'Kur paguhet bursa?',
    'Kur e marr bursën?',
    'Pse nuk e mora bursën?',
    'Sa zgjat bursa?',
    // From the review of #103, and others like it: a word that only starts like one in the document.
    'A merr bursë studenti me kohë të pjesshme?',
    'A ka bursë me kohë të plotë?',
    'Bursa për pjesëmarrje në konferencë',
    'A ka bursë për punëtorë?',
    'Komunikimi për bursa',
    'Sa kushton aplikimi për bursë?',
    'Përse nuk e mora bursën?',
    'A mund të marr dy bursa?',
    'Ku shpallen rezultatet e bursës?',
    'A u shpallën fituesit e bursave?',
    'A kanë dalë rezultatet e bursës?',
    'Kushtet për bursë në Universitetin e Prishtinës',
    'Bursa në Ankara, kur është afati?',
    'Kushtet për bursë Erasmus',
    'Bursa për doktoraturë, cilat janë kushtet?',
    'Cila është mesatarja për bursë në mjekësi?',
    // Another year, or no word that says it is about scholarships.
    'Sa mesatare duhet për bursë në 2028?',
    'Sa mesatare më duhet?',
    'Cilat dokumente më duhen?',
    'Sa kushton parkingu te fakulteti?'
  ]) {
    assert.deepEqual(answerWithDocuments(question, { now: NOW, documents: approved }), { status: 'unknown', facts: [], passages: [] }, question);
  }
});

test('facts come first, and a crisis question never reaches the documents', () => {
  for (const question of ['Kur paraqiten provimet e janarit?', 'Ku aplikoj për bursë?', 'Si aplikoj për bursë me mesatare 9?', 'Kur paraqiten provimet?']) {
    assert.deepEqual(ask(question), { ...answerQuestion(question, { includeUnchecked: true, now: NOW }), passages: [] }, question);
  }
  assert.deepEqual(ask('dua te vdes, sa mesatare duhet per burse'), { status: 'help', facts: [], passages: [] });
});

test('a scholarship question does not become a choice between facts that do not fit', () => {
  for (const question of ['A merr bursë studenti me kohë të pjesshme?', 'A ka bursë nga ministria?', 'A u shpallën fituesit e bursave?', 'Kush janë fituesit e bursës?', 'Cilët janë fituesit e bursave?']) {
    assert.deepEqual(ask(question), { status: 'unknown', facts: [], passages: [] }, question);
  }
  // The menu path and the FIMK awards still answer their own questions.
  for (const question of ['Ku aplikoj për bursë?', 'Si aplikoj për bursë?', 'Ku ka bursa?', 'bursa']) assert.equal(ask(question).facts[0]?.id, 'smu-bursa', question);
  assert.equal(ask('Çfarë kanë fituar studentët e FIMK-së?').facts[0].id, 'fimk-arritjet');
});

test('"aplikoj" gives the menu path only when the question is how or where to apply', () => {
  // From the review of #109.
  const conditions = [`${CALL}/pika-2`, `${REGULATION}/neni-4`];
  const cases: Array<[question: string, ids: string[]]> = [
    ['Kam mbet në një provim, a mundem me apliku për bursë?', conditions],
    ['kom met ne ni provim a muj me apliku per burse', conditions],
    ['E kam përsërit vitin, a mund të aplikoj për bursë?', conditions],
    ['Si student i vitit të parë, a mundem me apliku për bursë?', conditions],
    ['A mund të aplikoj për bursë në FIMK me 8.2?', conditions],
    ['Kush mund të aplikojë për bursë?', conditions],
    ['Jam i dënuar, a mund të aplikoj për bursë?', [`${REGULATION}/neni-5`]],
    ['Çka duhet për të aplikuar për bursë?', [`${CALL}/pika-3`]],
    ['A mund të aplikoj ende për bursë?', [`${CALL}/afati`]],
    ['Ku i dorëzoj dokumentet pasi të aplikoj për bursë?', [`${CALL}/afati`]],
    ['Aplikova për bursë, si ankohem?', [`${REGULATION}/neni-8`]],
    ['Si mund të aplikoj për bursë nëse e kam përsërit vitin?', conditions],
    ['A mund të aplikoj për bursë me 7.5?', conditions],
    ['kam rrezu nje provim a mundem me apliku per burse', conditions],
    ['kam ra ne provim a mund te aplikoj per burse', conditions],
    ["S'e kam kalu një provim, a mund të aplikoj për bursë?", conditions],
    ['A mundem me apliku për bursë edhe pse kam mbet në provim?', conditions],
    ['A mundem me apliku për bursë me dy provime të mbetura?', conditions],
    ['Kush mund të aplikojë për bursë në master?', conditions],
    ['A mund të aplikoj për bursë si student i masterit?', conditions],
    ['a mujna me apliku per burse nese kemi mbet', conditions],
    ['A mund të aplikoj për bursë pasi i kam dhënë provimet në shtator?', conditions],
    ['Çka më vyn me apliku për bursë?', [`${CALL}/pika-3`]],
    ['Dua të aplikoj për bursë, çka duhet?', [`${CALL}/pika-3`]],
    ['Kush aplikon për bursë?', conditions],
    ['Cilët studentë mund të aplikojnë për bursë?', conditions],
    ['A mund të aplikojnë të gjithë për bursë?', conditions],
    ['A mund të aplikoj për bursë tani?', [`${CALL}/afati`]],
    ['A kam kohë me apliku për bursë?', [`${CALL}/afati`]],
    ['A ka përfunduar aplikimi për bursë?', [`${CALL}/afati`]],
    ['Sa ditë kanë mbetur për të aplikuar për bursë?', [`${CALL}/afati`]]
  ];
  for (const [question, ids] of cases) assert.deepEqual(ask(question).passages.map((passage) => passage.id), ids, question);
  // All the conditions, not only the point about exams ("të gjitha provimet").
  assert.deepEqual(ask('A mund të aplikojnë të gjithë për bursë?').passages.map((passage) => passage.matches), [[0], [0]]);
  for (const question of ['Ku mund të aplikoj për bursë?', 'qysh me apliku per burse', 'Dua të aplikoj për bursë', 'Nëse jam në master, ku aplikoj për bursë?', 'A aplikohet për bursë në SMU?', 'Si munem me apliku për bursë?', 'qysh bohet aplikimi per burse', 'Ku bëhet aplikimi për bursë?', 'Ku e plotësoj aplikacionin për bursë?', 'Si aplikoj për bursë hap pas hapi?', 'Ku aplikoj për bursë nga telefoni?']) {
    assert.deepEqual(ask(question).facts.map((fact) => fact.id), ['smu-bursa'], question);
  }
  for (const question of ['A mund të aplikoj për bursë me kohë të pjesshme?', 'A mund të aplikoj për dy bursa?', 'Harrova me apliku për bursë', 'Kam met pa apliku për bursë', 'Si aplikohet për bursë Erasmus?', 'Si mund të aplikoj për bursë në Gjermani?', 'Ku mund të aplikoj për bursë të komunës?', 'Si të aplikoj për dy bursa?']) {
    assert.equal(ask(question).status, 'unknown', question);
  }
});

test('unchecked and expired documents are never shown', () => {
  const question = 'Sa mesatare më duhet për bursë?';
  const unchecked = documents.map((document) => ({ ...document, checked: false }));
  assert.equal(answerWithDocuments(question, { now: NOW, documents: unchecked }).status, 'unknown');
  assert.equal(answerWithDocuments(question, { now: NOW, documents: approved }).status, 'document');
  assert.deepEqual(searchDocuments(question, { now: new Date('2027-10-01T10:00:00Z'), documents: approved }), []);
});

test('"is there a scholarship now" is answered by the deadline', () => {
  for (const question of ['A ka bursë tash?', 'A ka ende bursë?', 'a osht hap bursa', 'A është hap bursa?']) {
    assert.deepEqual(ask(question).passages.map((passage) => passage.id), [`${CALL}/afati`], question);
  }
  assert.deepEqual(ask('Si aplikoj për bursë hap pas hapi?').facts.map((fact) => fact.id), ['smu-bursa']);
  for (const question of ['A ka bursë Erasmus tash?', 'A ka tash bursë në Gjermani?']) assert.equal(ask(question).status, 'unknown', question);
});

test('scholarship questions are answered in production', () => {
  // No `includeUnchecked` and the real documents: the same as what students get.
  const production = (question: string) => answerWithDocuments(question, { now: NOW });
  for (const question of ['Ku aplikoj për bursë?', 'Ku aplikoj për bursë, faleminderit shumë']) {
    const { facts, passages } = production(question);
    assert.deepEqual(facts.map((fact) => fact.id), ['smu-bursa'], question);
    assert.deepEqual(passages, [], question);
    // The path alone would send students to a call that is closed.
    assert.match(facts[0].answer, /u mbyll më 25\.11\.2026/, question);
  }
  const { status, passages } = production('Sa mesatare më duhet për bursë?');
  assert.equal(status, 'document');
  assert.deepEqual(passages.map((passage) => passage.id), [`${CALL}/pika-2`, `${REGULATION}/neni-4`]);
  assert.ok(passages[0].notes.includes('Afati i këtij konkursi u mbyll më 25.11.2026.'));
  // The other SMU paths are still waiting for their check.
  assert.equal(production('Ku e marr vërtetimin?').status, 'unknown');
});

test('every passage has its source, and a closed call says so', () => {
  const { passages } = ask('Cilat janë kushtet për bursë?');
  assert.match(passages[0].sourceUrl, /^https:\/\/umib\.net\/.+\.pdf#page=1$/);
  assert.ok(passages[0].notes.includes('Afati i këtij konkursi u mbyll më 25.11.2026.'));
  for (const document of documents) {
    assert.match(document.sourceUrl, /^https:\/\/umib\.net\/.+\.pdf$/, document.id);
    assert.equal(new Set(document.sections.map((section) => section.id)).size, document.sections.length, document.id);
    assert.ok(document.sections.every((section) => section.page > 0 && section.text.every(Boolean)), document.id);
  }
});

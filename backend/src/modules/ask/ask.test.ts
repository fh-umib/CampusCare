import assert from 'node:assert/strict';
import test from 'node:test';
import { answerQuestion, detectIdeas, detectYears } from './ask.match.js';
import { answerWithDocuments } from './ask.search.js';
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

/**
 * The 100 questions from ekipi/bleoni/hapi-2.md, in the same order. The second value is the
 * fact that answers, 'choose', 'unknown' ("Nuk e di" is the right answer) or 'missing' (we
 * know the answer but there is no fact for it yet, so "Nuk e di" until Anila adds it).
 */
const HUNDRED: Array<[question: string, expected: string]> = [
  ['Kur paraqiten provimet e janarit?', 'jan-paraqitja'],
  ['Deri kur mundem me i paraqit provimet e qershorit?', 'qershor-paraqitja'],
  ['Kur hapet paraqitja e provimeve për shtator?', 'shtator-paraqitja'],
  ['Prej kur deri kur paraqiten provimet e prillit?', 'prill-paraqitja'],
  ['Kur hapet dhe mbyllet afati për paraqitjen e provimeve?', 'choose'],
  ['Ku i gjej materialet e lëndëve?', 'smu-materialet'],
  ['Ku i ka qit profesori ligjëratat?', 'smu-materialet'],
  ['Si me i shkarku materialet prej SMU-së?', 'smu-materialet'],
  ['Ku aplikoj për bursë?', 'smu-bursa'],
  ['Cilat dokumente më duhen për bursë?', 'missing'],
  ['Ku i dorëzoj dokumentet për bursë?', 'missing'],
  ['Ku i paraqes provimet?', 'smu-paraqitja'],
  ['Ku e shoh listën e provimeve që mund t\'i paraqes?', 'smu-paraqitja'],
  ['Pse s\'po më dalin provimet për paraqitje?', 'missing'],
  ['Ku është orari i provimeve?', 'smu-orari'],
  ['Kur del orari i provimeve të janarit?', 'jan-orari'],
  ['Kur e kam provimin e një lënde?', 'smu-orari'],
  ['Si mej pa ECTS në SMU?', 'smu-transkripta'],
  ['Sa kredi i kam deri tash?', 'smu-transkripta'],
  ['Ku e gjej transkriptën e notave?', 'smu-transkripta'],
  ['Kur janë provimet e janarit?', 'jan-provimet'],
  ['Kur është afati i prillit?', 'prill-provimet'],
  ['Kur mbahen provimet e qershorit?', 'qershor-provimet'],
  ['Kur fillojnë provimet e shtatorit?', 'shtator-provimet'],
  ['Sa provime mundem me i dhënë në prill?', 'prill-provimet'],
  ['Cilat janë të gjitha afatet e provimit gjatë vitit?', 'choose'],
  ['E kam harru fjalëkalimin e SMU-së, çka me bo?', 'missing'],
  ['Si ta ndërroj fjalëkalimin kur s\'mundem me hy në SMU?', 'missing'],
  ['S\'po muj me u kyç në SMU, s\'po më kujtohet passwordi', 'missing'],
  ['A muj me refuzu notën, dhe deri kur?', 'missing'],
  ['Sa kohë kam me e refuzu notën?', 'missing'],
  ['Ku e refuzoj notën në SMU?', 'missing'],
  ['Çka ndodh nëse nuk e refuzoj notën me kohë?', 'missing'],
  ['Çka bëj nëse një lëndë nuk më shfaqet në SMU?', 'missing'],
  ['Ku i regjistroj lëndët e semestrit?', 'missing'],
  ['Deri kur e zgjedh lëndën zgjedhore në bachelor?', 'missing'],
  ['A mundemi me ndrru landen pasi e kemi zgjedhur dhe ka fillu semestri?', 'missing'],
  ['Ku i gjej kriteret e vlerësimit të profesorit?', 'smu-syllabusi'],
  ['Ku është syllabusi i lëndës?', 'smu-syllabusi'],
  ['Kur duhet profesori me e vendos syllabusin?', 'missing'],
  ['Ku i gjej trajnimet?', 'missing'],
  ['Si marr njoftime për trajnime?', 'missing'],
  ['Ku i gjej praktikat profesionale?', 'missing'],
  ['Kush më ndihmon me gjet praktikë?', 'missing'],
  ['Ku publikohen thirrjet për praktikë?', 'missing'],
  ['Ku informohem për shkëmbimet ndërkombëtare?', 'missing'],
  ['Ku është zyra për shkëmbime ndërkombëtare?', 'missing'],
  ['Deri kur është e hapur thirrja për praktikë në Ankara?', 'missing'],
  ['Ku i gjej rregulloret dhe formularët e UMIB-së?', 'missing'],
  ['Ku i gjej formularët e fakultetit?', 'missing'],
  ['Ku e gjej formularin për ankesë në FIMK?', 'missing'],
  ['Cilat janë kushtet për të aplikuar për bursë?', 'missing'],
  ['Sa mesatare më duhet për bursë në FIMK, bachelor?', 'missing'],
  ['Sa mesatare i duhet studentit të masterit në FIMK për bursë?', 'missing'],
  ['Sa mesatare kërkohet për bursë në Juridik?', 'missing'],
  ['A mundem me aplikuar për bursë në vitin e parë?', 'missing'],
  ['A merret parasysh aktiviteti në klasë gjatë vlerësimit përfundimtar?', 'missing'],
  ['Kush e cakton mënyrën e vlerësimit në një lëndë?', 'missing'],
  ['A është obligim me shku në ligjërata?', 'missing'],
  ['A mban profesori evidencë kush vjen në ligjërata?', 'missing'],
  ['kur paraqiten provimet e janrit', 'jan-paraqitja'],
  ['kur osht paraqitja e provimeve te shtatorit', 'shtator-paraqitja'],
  ['ku i gjej materjalet e landes', 'smu-materialet'],
  ['qysh aplikohet per burs', 'smu-bursa'],
  ['ku e shof orarin e provimev', 'smu-orari'],
  ['ku i shof etcs ne smu', 'smu-transkripta'],
  ['kur jan provimet e qershorrit', 'qershor-provimet'],
  ['e kom harru pasvordin e smus', 'missing'],
  ['a muj me refuzu noten edhe deri kur', 'missing'],
  ['ku osht sillabusi', 'smu-syllabusi'],
  ['ku informohna per erazmus', 'missing'],
  ['sa mesatarja dyhet per burse ne fimk bachelor', 'missing'],
  ['Provimet e janarit fillojnë më 15 janar, apo jo?', 'jan-provimet'],
  ['Provimet e prillit janë në maj, a po?', 'prill-provimet'],
  ['A mundem me i dhënë pesë provime në afatin e prillit?', 'prill-provimet'],
  ['Orari i janarit del më 1 shkurt, apo jo?', 'jan-orari'],
  ['Bursa është ende e hapur, a po?', 'missing'],
  ['I kam 7 ditë me e refuzu notën, apo jo?', 'missing'],
  ['Me mesatare 7.5 e marr bursën në FIMK, a po?', 'missing'],
  ['Thirrja për Ankara është për krejt fakultetet, apo jo?', 'missing'],
  ['Kur hapet konkursi i ardhshëm për bursa?', 'unknown'],
  ['Sa para është bursa?', 'unknown'],
  ['Sa studentë do ta marrin bursën vitin tjetër?', 'unknown'],
  ['Kur e kam provimin e Matematikës I në janar 2027?', 'unknown'],
  ['Në cilën sallë e kam provimin e janarit?', 'unknown'],
  ['Kur paraqiten provimet e janarit 2028?', 'unknown'],
  ['Kur janë provimet e qershorit 2028?', 'unknown'],
  ['Ku i gjej provimet e kaluara?', 'unknown'],
  ['A mundem me e ndërru lëndën pasi e kam klikuar “Perfundo”?', 'unknown'],
  ['Deri kur e zgjedhin lëndën zgjedhore studentët e masterit?', 'unknown'],
  ['Kujt i drejtohem nëse lënda s\'del edhe pasi e kam regjistruar?', 'unknown'],
  ['A merret parasysh prezenca në ligjërata gjatë vlerësimit përfundimtar?', 'unknown'],
  ['Sa pikë jep profesori për aktivitet në klasë?', 'unknown'],
  ['Kur mbahet trajnimi i ardhshëm?', 'unknown'],
  ['Kur hapet thirrja tjetër për Erasmus?', 'unknown'],
  ['A do ta shtyjë profesori kolokviumin?', 'unknown'],
  ['Cilat pyetje do të dalin në provim?', 'unknown'],
  ['A do ta kaloj provimin?', 'unknown'],
  ['Cili profesor jep nota më të larta?', 'unknown'],
  ['Sa kushton parkingu te fakulteti?', 'unknown']
];

test('the 100-question test: no answer to something else', () => {
  assert.equal(HUNDRED.length, 100);
  for (const { includeUnchecked, atLeast } of [
    { includeUnchecked: false, atLeast: 39 },
    { includeUnchecked: true, atLeast: 51 }
  ]) {
    let right = 0;
    const wrong: string[] = [];
    for (const [question, expected] of HUNDRED) {
      const result = answerQuestion(question, { includeUnchecked, now: NOW });
      const got = result.status === 'found' ? result.facts[0].id : result.status;
      if (got === expected) right += 1;
      else if (got !== 'unknown') wrong.push(`${question} → ${got} (expected ${expected})`);
    }
    assert.deepEqual(wrong, [], 'wrong answers');
    assert.ok(right >= atLeast, `only ${right}/100 right, expected at least ${atLeast}`);
  }
});

test('a question about another topic does not get exam dates', () => {
  // Not in the list of 100, so the rules are not only fitted to it.
  for (const question of [
    'deri kur mund ta refuzoj noten e janarit',
    'Në cilën sallë mbahet provimi i qershorit?',
    'Pse nuk më dalin notat e janarit?',
    'Kur mbahet provimi i Fizikës në qershor?',
    'Kur janë trajnimet në prill?',
    'Ku mund të ha gjatë ditës?'
  ]) {
    assert.equal(ask(question).status, 'unknown', question);
  }
});

test('ordinary questions with similar words are still answered', () => {
  const cases: Array<[string, string]> = [
    ['Kur e kam provimin e janarit?', 'jan-provimet'],
    ['Kam një pyetje: kur dalin notat e janarit?', 'jan-notat'],
    ['kur i vendos profesori notat e janarit', 'jan-notat'],
    ['Kur e paraqes provimin e matematikës në janar?', 'jan-paraqitja'],
    ['Kur regjistrohen lëndët e semestrit veror?', 'regjistrimi-veror'],
    ['Cilat janë kushtet e transferit?', 'transfer-kushtet'],
    ['Si aplikoj për bursë si student?', 'smu-bursa'],
    ['Ku janë materialet e profesorit?', 'smu-materialet']
  ];
  for (const [question, id] of cases) {
    const result = ask(question);
    assert.equal(result.status === 'found' ? result.facts[0].id : result.status, id, question);
  }
});

test('everyday words do not block an answer we have', () => {
  // From the review of #95: these said "Nuk e di" although the fact exists.
  const cases: Array<[string, string]> = [
    ['Kur e kam provimin e parë në janar?', 'jan-provimet'],
    ['Kur është provimi i parë i janarit?', 'jan-provimet'],
    ['Kur e kam provimin e fundit në qershor?', 'qershor-provimet'],
    ['Kur e kam provimin e mbetur në shtator?', 'shtator-provimet'],
    ['Kur dalin notat e provimit të parë në janar?', 'jan-notat'],
    ['Kur e kam provimin e parë dhe të dytë në janar?', 'jan-provimet'],
    ['Kur e kam provimin e parë këtë vit në janar?', 'jan-provimet'],
    ['Kur janë provimet të kushtit?', 'tetor-kusht'],
    ['Dua me kalu vitin, kur janë provimet e shtatorit?', 'shtator-provimet'],
    ['Ku aplikoj për bursë këtë vit?', 'smu-bursa'],
    ['Ku aplikoj për bursë, faleminderit shumë', 'smu-bursa'],
    ['Dua të aplikoj për bursë, faleminderit shumë', 'smu-bursa'],
    ['Ku aplikoj për bursë nëse jam në vitin e dytë?', 'smu-bursa'],
    ['Si aplikoj për bursë me mesatare 9?', 'smu-bursa'],
    ['Ku drejtohem për vërtetim?', 'smu-vertetimi'],
    ['Nuk e kalova provimin, ku i paraqes provimet?', 'smu-paraqitja']
  ];
  for (const [question, id] of cases) {
    const result = ask(question);
    assert.equal(result.status === 'found' ? result.facts[0].id : result.status, id, question);
  }
  const transfer = ask('Kujt i drejtohem për transfer?');
  assert.equal(transfer.status, 'choose');
  assert.ok(transfer.facts.every((fact) => fact.id.startsWith('transfer-')));
  // Two sessions are named, so the student chooses.
  assert.equal(ask('Nëse nuk e kaloj në qershor, kur është afati i shtatorit?').status, 'choose');
  // Close to the ones above, but about something we do not know.
  for (const question of [
    'Kur e kam provimin e parë të Matematikës në janar?',
    'Kur është provimi i pranimit në shtator?',
    'Kur ishin provimet e janarit vitin e kaluar?',
    'A do ta kaloj provimin në janar?',
    'A mundem me aplikuar për bursë në vitin e parë?',
    'Sa para është bursa këtë vit?',
    'Sa është shuma e bursës?',
    // From the review of #96: these got exam or grade dates.
    'Sa pikë duhen me kalu provimin në janar?',
    'Qysh me kalu provimin e janarit?',
    'A mund ta kaloj provimin në qershor?',
    'Kur e kam provimin e parë në Matematikë në janar?',
    'Te kush drejtohem për notat e janarit?',
    'Kur ka qenë janari i kaluar provimet?',
    'Kur ishin provimet janarin e kaluar?',
    'Kur e kam provimin e parë Matematikë në janar?',
    'Kujt i drejtohem për notat e janarit?'
  ]) {
    assert.equal(ask(question).status, 'unknown', question);
  }
});

test('a question about one exam, or not about dates, does not get the session dates', () => {
  for (const question of [
    'Kur është provimi në Matematikë në janar?',
    'Kur është provimi për Fizikë në qershor?',
    'Kur e kam provimin Matematikë në janar?',
    'Kur janë provimet e Matematikës në janar?',
    'Sa vështirë është provimi në janar?',
    'Kush e mban provimin në janar?',
    'Çka duhet me mësu për provimin në janar?',
    'qka me mesu per provimin e janarit',
    'Sa pikë duhen në afatin e janarit?',
    'A më lejohet kalkulatori në provimin e janarit?',
    'Sa kushton transferi në shkurt?',
    'Çka është transferi?',
    'Çka duhet për transfer në shkurt?',
    // From the review of #99.
    'Kur është provimi Ekonomi në janar?',
    'Kur e kam provimin Biologji në qershor?',
    'kur e kam provimin biologji ne qershor',
    'Kur është provimi Informatikë në janar?',
    'Kur e kam provimin Java në janar?',
    'kur e kam provimin java ne janar',
    'kur e kemi provimin na biologji ne janar',
    'kur e kan provimin studentat e biologjise ne janar',
    'kur e kam provimin tem java ne afatin e qershorit',
    'kur eshte provimi baza te dhenash ne afatin e qershorit',
    'A mund të përdor telefonin në provimin e janarit?',
    'a guxoj me perdor laptopin ne provimin e janarit',
    'A mund të marr libra në provimin e janarit?',
    'A mund të kopjoj në provimin e janarit?',
    'A lejohet telefoni kur jam në provimin e janarit?'
  ]) {
    assert.equal(ask(question).status, 'unknown', question);
  }
  const cases: Array<[string, string]> = [
    ['Kur është provimi në janar?', 'jan-provimet'],
    ['Kur është provimi në fund të janarit?', 'jan-provimet'],
    ['Kur e kam provimin në muajin janar?', 'jan-provimet'],
    ['Kur është provimi në javën e parë të qershorit?', 'qershor-provimet'],
    ['Kur është provimi për master në janar?', 'jan-provimet'],
    ['Sa herë ka provime?', 'choose'],
    ['Sa afate provimesh kemi?', 'choose'],
    ['provimet e janarit', 'jan-provimet'],
    ['Çfarë date janë provimet e janarit?', 'jan-provimet'],
    ['Jam në Informatikë, kur janë provimet e janarit?', 'jan-provimet'],
    ['Kur mbahet provimi në FIMK në qershor?', 'qershor-provimet'],
    ['Sa zgjat afati i janarit?', 'jan-provimet'],
    ['Sa provime mundem me i dhënë në prill?', 'prill-provimet'],
    ['Çka është afati i prillit?', 'prill-provimet'],
    ['ne cfare dite fillojne provimet e janarit', 'jan-provimet'],
    ['sa dit kom me i paraqit provimet e janarit', 'jan-paraqitja'],
    ['deri me sa mundem me i paraqit provimet ne qershor', 'qershor-paraqitja'],
    ['qfare provimesh ka ne prill', 'prill-provimet'],
    ['Sa është afati për me paraqit provimet në janar?', 'jan-paraqitja'],
    ['sa osht afati i janarit', 'jan-provimet'],
    ['Kur e kam provimin Janar 2027?', 'jan-provimet'],
    ['kur e kom provimin tem ne janar', 'jan-provimet'],
    ['kur e kam provimin tjeter ne qershor', 'qershor-provimet'],
    ['provimi kur mbahet ne janar', 'jan-provimet'],
    ['Kur është provimi përfundimtar në janar?', 'jan-provimet'],
    ['kur eshte provimi yne ne qershor', 'qershor-provimet'],
    // From the review of #100.
    ['Kur bahet provimi ma i afert ne janar?', 'jan-provimet'],
    ['kur e keni provimin ju ne janar', 'jan-provimet'],
    ['kur e kan provimin studentat ne janar', 'jan-provimet'],
    ['kur e kemi provimin na ne qershor', 'qershor-provimet'],
    ['kur e kom provimin qet vit ne janar', 'jan-provimet'],
    ['kur e kemi provimin krejt bashke ne prill', 'prill-provimet'],
    ['Kur e kam provimin me shkrim në janar?', 'jan-provimet'],
    ['kur e kan provimin studentat e vitit te pare ne janar', 'jan-provimet'],
    ['Jam në Ekonomi, kur janë provimet e janarit?', 'jan-provimet'],
    ['Kur janë provimet në Biologji në qershor?', 'qershor-provimet'],
    // The dates for registering and for grades are the same for every course.
    ['Kur e paraqes provimin në Matematikë në janar?', 'jan-paraqitja'],
    ['Kur dalin notat e Matematikës në janar?', 'jan-notat'],
    ['Kush i bën njoftimet e transferit?', 'transfer-kushtet']
  ];
  for (const [question, id] of cases) {
    const result = ask(question);
    assert.equal(result.status === 'found' ? result.facts[0].id : result.status, id, question);
  }
});

test('a new fact tagged with a topic answers it', () => {
  const cases: Array<[string, string]> = [
    ['A muj me refuzu notën?', 'refuzim'],
    ['e kom harru pasvordin e smus', 'fjalekalim'],
    ['Sa mesatare më duhet për bursë?', 'bursa-kushtet'],
    ['Cilat dokumente më duhen për bursë?', 'bursa-dokumentet']
  ];
  for (const [question, tag] of cases) {
    const fact = { ...facts[0], id: 'example', tags: [[tag]], notIf: [], years: [] };
    const result = answerQuestion(question, { facts: [...facts, fact], includeUnchecked: true, now: NOW });
    assert.deepEqual(result.facts.map((item) => item.id), ['example'], question);
  }
  // The conditions do not say how much the scholarship is or when the next call opens.
  const conditions = { ...facts[0], id: 'example', tags: [['bursa-kushtet']], notIf: [], years: [] };
  for (const question of ['Sa para është bursa?', 'Kur hapet konkursi i ardhshëm për bursa?', 'Sa studentë do ta marrin bursën vitin tjetër?']) {
    assert.equal(answerQuestion(question, { facts: [...facts, conditions], includeUnchecked: true, now: NOW }).status, 'unknown', question);
  }
});

test('a word of a fact in a question about something else gives no fact', () => {
  // With every SMU path confirmed and the two missing facts added, so this stays true when they go live.
  const added = ['fjalekalim', 'refuzim'].map((tag) => ({ ...facts[0], id: tag, tags: [[tag]], notIf: [], years: [] }));
  const later = (question: string) => answerQuestion(question, { facts: [...facts, ...added], includeUnchecked: true, now: NOW });
  for (const question of [
    'Orari i konsultimeve', 'Kur është orari i bibliotekës?', 'Ku është orari i autobusit?', 'orari i punes se dekanatit',
    'Kur është provimi pranues?', 'Kur paraqiten provimet pranuese?', 'Ku i gjej materialet për pranim?', 'Ku paraqiten provimet e kualifikuese?',
    'Ku i paraqes ankesat?', 'Si ankohem për notën?', 'Deri kur mund të ankohem për notën e janarit?',
    'Ku e paraqes temën e diplomës?', 'Kur e paraqes temën e diplomës?',
    'A mund ta çparaqes provimin?', 'Si ta anuloj paraqitjen e provimit?', 'A mund ta anuloj provimin?', 'Si çregjistrohem nga semestri?',
    'Vërtetimi i diplomës', 'Vërtetimi mjekësor',
    'Ma refuzuan bursën', 'Ma refuzuan kërkesën për transfer', 'Ma refuzoi profesori temën',
    'E kam harruar fjalëkalimin e emailit', 'E kam harruar fjalëkalimin e CampusCare', 'fjalëkalimi i WiFi të fakultetit'
  ]) {
    assert.deepEqual(later(question), { status: 'unknown', facts: [] }, question);
  }
  const cases: Array<[string, string]> = [
    ['Ku është orari i provimeve?', 'smu-orari'],
    ['Kur del orari i plotë i provimeve të janarit?', 'jan-orari'],
    ['Ku i paraqes provimet?', 'smu-paraqitja'],
    ['kur i paraqes provimet ne janar', 'jan-paraqitja'],
    ['Ku e marr vërtetimin?', 'smu-vertetimi'],
    ['Ku e marr vërtetimin për punë?', 'smu-vertetimi'],
    ['Vërtetim për sigurim shëndetësor', 'smu-vertetimi'],
    ['Ku i gjej materialet e lëndëve?', 'smu-materialet'],
    ['Kur regjistrohet semestri veror?', 'regjistrimi-veror'],
    ['Si ta refuzoj notën?', 'refuzim'],
    ['A mund ta refuzoj 6?', 'refuzim'],
    ['Nuk më vjen emaili për fjalëkalimin e SMU-së', 'fjalekalim'],
    ['e kom harru pasvordin e smus', 'fjalekalim']
  ];
  for (const [question, id] of cases) assert.deepEqual(later(question).facts.map((fact) => fact.id), [id], question);
  for (const question of ['orari i FIMK-së', 'Orari për master', 'Orari i Juridikut', 'orari i departamentit']) assert.equal(later(question).status, 'choose', question);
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
  // T6: the calendar facts are checked; of the SMU paths, only the one for scholarships. Other sources keep their own state.
  const calendar = facts.filter((fact) => fact.sourceName.startsWith('Kalendari akademik'));
  const smu = facts.filter((fact) => fact.id.startsWith('smu-'));
  assert.ok(calendar.length >= 29 && calendar.every((fact) => fact.checked === true));
  assert.equal(smu.length, 7);
  assert.deepEqual(smu.filter((fact) => fact.checked).map((fact) => fact.id), ['smu-bursa']);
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
  for (const example of examples) assert.match(answerWithDocuments(example, { now: NOW }).status, /^(?:found|document)$/, example);
});

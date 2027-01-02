import { facts as allFacts, type Fact } from './facts.js';
import { isCrisis } from './ask.safety.js';
import { normalize } from './ask.text.js';

export { normalize };

/**
 * "Pyet CampusCare" without AI: the question is turned into a set of ideas (tags), and
 * a fact answers only if all the ideas it needs are in the question. The answer text is
 * always the fact's own text, so a date can never be invented.
 */

export type AskStatus = 'found' | 'choose' | 'unknown' | 'help';

export type PublicFact = Pick<Fact, 'id' | 'question' | 'answer' | 'sourceName' | 'sourceUrl' | 'sourceVersion' | 'validUntil' | 'checked'>;

export type AskResult = { status: AskStatus; facts: PublicFact[] };

export type AskOptions = {
  includeUnchecked?: boolean;
  now?: Date;
  facts?: Fact[];
};

export const MAX_QUESTION_LENGTH = 300;
const MAX_CHOICES = 4;

/** Word beginnings and whole words that signal an idea. */
type Signals = { stems: string[]; exact?: string[] };

/**
 * Each idea and the word beginnings that signal it. Matching is on the start of a word,
 * so "provimet", "provimeve" and "provimi" all count, and one typo is forgiven in
 * longer words ("janrit" → janar).
 */
const IDEAS: Record<string, Signals> = {
  provim: { stems: ['provim', 'provime', 'afat', 'ezam'] },
  paraqit: { stems: ['paraqit', 'paraqes', 'paraqet', 'lajmero'] },
  orari: { stems: ['orar'] },
  notat: { stems: ['nota', 'notat', 'noten', 'noteve'] },
  periudha: { stems: ['mbah', 'periudh', 'zgjat', 'fillojne'] },
  janar: { stems: ['janar'] },
  shkurt: { stems: ['shkurt'] },
  prill: { stems: ['prill'] },
  qershor: { stems: ['qershor'] },
  shtator: { stems: ['shtator'] },
  tetor: { stems: ['tetor'] },
  // Whole words only: "kushton" (costs) must not mean "kusht" (the resit session).
  kusht: { stems: [], exact: ['kusht', 'kushte', 'kushtet', 'kushti', 'kushtit', 'kushteve'] },
  semestr: { stems: ['semest'] },
  veror: { stems: ['veror', 'verore', 'pranver'] },
  dimeror: { stems: ['dimer', 'dimror'] },
  regjistr: { stems: ['regjistr', 'rexhistr', 'regjstr'] },
  transf: { stems: ['transfer', 'transferim'] },
  vendim: { stems: ['vendim', 'rezultat'] },
  njoftim: { stems: ['njoftim'] },
  // Not "ndrro drejtimin": changing your study programme is a different process.
  planprogram: { stems: ['planprogram', 'plan programi'] },
  // Not "pushim": the winter break is not the list of public holidays.
  festa: { stems: ['festa', 'festat', 'festive'] },
  mesim: { stems: ['mesim', 'ligjerat', 'leksion'] },
  transkript: { stems: ['transkript'] },
  vertetim: { stems: ['vertetim', 'certifikat'] },
  material: { stems: ['material'] },
  syllabus: { stems: ['syllab', 'silab'] },
  bursa: { stems: ['burs'] },
  // FIMK achievements (from the museum, each with a umib.net article).
  // Not "cmim" (also means price) and not "ai" (also means "he").
  fitore: { stems: ['fitoi', 'fituan', 'fituar', 'fitues', 'fitore', 'arritj', 'hackathon', 'hakaton'], exact: ['gara', 'garat', 'garen', 'garave', 'gare'] },
  shesafe: { stems: ['shesafe', 'sheild'] },
  kru: { stems: ['ujesjelles', 'kru mitrovica'], exact: ['kru'] },
  kosovoai: { stems: ['kosovo ai', 'ai for business'] },
  healthcare: { stems: ['healthcare', 'humanoid', 'best business idea'] },
  cyber: { stems: ['cyber', 'kibernet', 'capture the flag'] },
  where: { stems: [], exact: ['ku', 'si', 'where'] }
};

/**
 * Topics that no date fact covers. "A muj me refuzu notën?" has the word "notën", but the
 * day grades are published does not answer it. When a topic is in the question, only a fact
 * tagged with that topic may answer. A new fact with the tag is picked up without changes here.
 */
const TOPICS: Record<string, Signals> = {
  refuzim: { stems: ['refuz'] },
  fjalekalim: { stems: ['fjalekalim', 'password', 'pasvord'] },
  salla: { stems: ['sall'] },
  trajnim: { stems: ['trajnim'] },
  vleresim: { stems: ['vleresim', 'aktivitet', 'prezenc'] },
  // Why something does not work, and who to ask.
  arsye: { stems: [], exact: ['pse', 'perse'] },
  kontakt: { stems: ['drejtohe'], exact: ['kujt'] },
  // What will be in the exam, if I will pass, which professor grades higher.
  pyetjet: { stems: ['cilat pyetje', 'cfare pyetje'], exact: ['pyetjet'] },
  kalim: { stems: ['a do ta kaloj', 'a do te kaloj', 'a e kaloj', 'a kam me kalu', 'a kam me e kalu'] },
  kaluar: { stems: ['e kaluar', 'i kaluar', 'provimeve te kaluar', 'vitit te kaluar'] },
  krahasim: { stems: ['cili profesor', 'cilet profesor', 'nota me te larta', 'nota te larta'] },
  // The entrance exam and a complaint are not the usual exam session.
  pranim: { stems: ['pranues', 'pranim', 'kualifikues'] },
  ankese: { stems: ['ankes', 'ankoh', 'ankim'], exact: ['anku', 'ankue'] }
};

/** Words that say a question is about exams or one of their sessions. */
const EXAM_WORDS = ['provim', 'afat', 'janar', 'shkurt', 'prill', 'qershor', 'shtator', 'tetor'];

/** "Orari i FIMK-së" still means the exam schedule. Anything else without exams, e.g. "orari i bibliotekës", is another one. */
const SCHEDULE_OWNERS = ['fimk', 'umib', 'fakultet', 'departament', 'drejtim', 'juridik', 'ekonomi', 'edukim', 'gjeoshkenc', 'teknologji', 'master', 'bachelor', 'student', 'vit', 'ri'];
/** Taking a registration back. Exact beginnings, because "çparaqes" is one letter away from "paraqes". */
const TAKE_BACK = /\b(?:anul|cparaq|cregjistr)/;
/** Passwords that are not the one for SMU. */
const OTHER_PASSWORD = /\b(?:e ?mail|gmail|wi ?fi|internet|eduroam|campuscare|moodle|teams|office)/;
/** Certificates that are not the one for the student status. "Vërtetim për punë" is: it says what the student needs it for. */
const OTHER_CERTIFICATE = /\b(?:vertetim|certifikat)\w* (?:i |e |te |se )?(?:diplom|mjekesor|shendetesor|punes|gjuh)/;

/**
 * The question has the word of a fact, but is about something else: "Ku i paraqes ankesat?" is not about
 * registering for exams. No fact has this topic, so the answer is "Nuk e di".
 */
function asksForSomethingElse(text: string, ideas: Set<string>) {
  const words = text.split(' ');
  const aboutExams = words.some((word) => EXAM_WORDS.some((stem) => wordMatches(word, stem)));
  const schedule = text.match(/\borar\w* (?:i|e|te|per|se) (\w+)/)?.[1];
  if (schedule && !aboutExams && !SCHEDULE_OWNERS.some((stem) => wordMatches(schedule, stem))) return true;
  // "Kur e paraqes temën?" names something. "Kur paraqiten?" does not.
  if (ideas.has('paraqit') && !aboutExams && /\bparaq\w+ (?:\w+ )?(?:tem|punim|diplom|dokument|kerkes)/.test(text)) return true;
  if (ideas.has('vertetim') && OTHER_CERTIFICATE.test(text)) return true;
  // "Refuzimi" alone and "A mund ta refuzoj 6?" are about a grade too.
  if (/\brefuz/.test(text) && !ideas.has('notat') && words.length > 1 && !/\b(?:[6-9]|10)\b/.test(text)) return true;
  return TAKE_BACK.test(text) || (/\b(?:fjalekalim|pas+[vw]ord)/.test(text) && OTHER_PASSWORD.test(text) && !/\bsmu/.test(text));
}

/** Topics that count only together with "bursa". Where to apply is not one of them. */
const SCHOLARSHIP_TOPICS: Record<string, Signals> = {
  // The year of study, not "këtë vit".
  'bursa-kushtet': { stems: ['mesatar', 'kusht', 'vitin e pare', 'vitin e dyte', 'vitin e trete', 'vit te pare', 'vit te perserit'] },
  'bursa-dokumentet': { stems: ['dokument'] },
  'bursa-afati': { stems: ['mbyll'], exact: ['hapur', 'hapet'] },
  // Whole words: "faleminderit shumë" is not about the amount.
  'bursa-shuma': { stems: ['sa student'], exact: ['para', 'shuma', 'shumen', 'shumes'] }
};

/** "Ku aplikoj për bursë?" asks for the place, whatever else the student says about themselves. */
const WHERE_TO_APPLY = /\b(?:ku|si|qysh)\b.*\baplik/;

/** "Provimin e parë" is not a course called "parë". */
const EXAM_ORDER = ['pare', 'dyte', 'trete', 'fundit', 'radhes', 'ardhshem', 'mbetur', 'rregullt'];

/** Words that can follow "provimin e" or "provimi në" without naming a course. */
const NOT_A_COURSE = [
  'i', 'e', 'te', 'nga', 'ne', 'me', 'per', 'dhe', 'ose', 'kete', 'ketij', 'kesaj', 'here', 'mua', 'fund', 'fillim', 'mes',
  'muaj', 'muajin', 'javen', 'diten', 'oren', 'master', 'bachelor', 'fimk', 'umib', 'smu', 'fakultet', 'fakultetin', 'fakultetit', 'universitet', 'universitetin', 'faleminderit'
];

/**
 * Courses named without "provimin e", e.g. "Kur e kam provimin Matematikë në janar?". Only names
 * that are not also a study programme: "Jam në Informatikë, kur janë provimet?" is a normal question.
 */
const COURSES = /\b(?:matemat|fizik|statistik|programim|anglisht|angleze|kimi|algoritm|kontabil|marketing|mikroekonomi|makroekonomi|elektronik)/;

/**
 * "Kur është provimi Ekonomi?": right after "provimi", a name like this is a course, also when
 * a study programme has the same name.
 */
const COURSE_AFTER_EXAM = /\bprovimi[nt]? (?:lend|histori|juridik|[a-z]*(?:logji|grafi|metri|nomi|sofi|ike|ika|iken)\b)/;
/** The same for any other name with a capital letter, e.g. "provimin Java". */
const NAME_AFTER_EXAM = /\bprovimi[nt]? +["'“”„]?(\p{Lu}\p{Ll}+)/u;
/** And in small letters, anywhere before the session: "provimin java në janar", "provimin na biologji në janar". */
const WORDS_BEFORE_SESSION = /\bprovimi[nt]? ([a-z]+(?: [a-z]+){0,5}?) (?:ne|per|e|te) (?:(?:afatin|muajin) e? ?)?(?:janar|shkurt|prill|qershor|shtator|tetor)/;
/**
 * Ordinary words in that place: "provimin tem në janar", "provimi mbahet në janar". Not "ai" (he),
 * which is also the name of a course.
 */
const NOT_A_NAME = [
  'ma', 'ju', 'juve', 'na', 'neve', 'une', 'ti', 'ata', 'ato', 'ajo', 'student', 'studenti', 'studentt', 'studentat', 'studentet', 'nxenesit', 'dikush', 'vet', 'vete', 'gjithe', 'krejt', 'bashke',
  't', 'par', 'dyt', 'temin', 'timin', 'tonin', 'tuaj', 'tuajin', 'tuj', 'zakonshem', 'zyrtar', 'kryesor', 'vjetor', 'shkruar', 'kte', 'qet', 'sot', 'neser', 'qitash', 'masi', 'mandej',
  'mire', 'ndoshta', 'patjeter', 'gjithmone', 'konkretisht', 'ekzaktesisht', 'afersisht', 'mundesisht', 'pak', 'flm', 'bre', 'o',
  'afert', 'afer', 'veshtire', 'vshtire', 'lehte', 'shume', 'lutem', 'shok', 'dit', 'dite', 'jave', 'ore',
  'shkrim', 'goje', 'rinj', 'dhane', 'dhene', 'jap', 'japim', 'saktesi', 'pari',
  'tem', 'tim', 'im', 'tend', 'tone', 'yne', 'yt', 'juaj', 'tjeter', 'final', 'perfundimtar', 'normalisht', 'zyrtarisht', 'fiks', 'perafersisht', 'praktik', 'teorik', 'gojor', 'online', 'vetem', 'a', 'kur', 'ku', 'si', 'qe', 'qysh', 'se', 'sa', 'cka', 'qka', 'cfare', 'qfare', 'cilen', 'cilat',
  'eshte', 'osht', 'asht', 'jane', 'jan', 'jon', 'ka', 'kam', 'kom', 'kemi', 'do', 'duhet', 'mund', 'mundem', 'muj', 'nuk', 'ska', 'po', 'u', 'mbahet', 'mbahen', 'behet', 'bohet', 'fillon', 'nis', 'mbaron', 'del', 'bie', 'zgjat', 'zgjate',
  'tash', 'tani', 'prap', 'prape', 'perseri', 'pastaj', 'sivjet', 'diku', 'sakte', 'saktesisht', 'zakonisht', 'apo', 'edhe', 'pra', 'pas', 'para', 'gjate', 'deri', 'prej', 'mbi', 'nese', 'kesaj', 'ketu', 'saj', 'tij', 'ndonje', 'cdo'
];

/**
 * Asks who, what or how many, not when. "Sa ditë", "deri me sa", "çfarë dite" and "çka është afati"
 * still ask about the dates, and so does "sa është afati".
 */
const NOT_A_DATE = new RegExp(
  [
    '\\bkush\\b',
    '\\b(?:cka|qka|cfare|qfare)\\b(?! (?:(?:eshte|jane|osht|jan) )?(?:afat|provim|dit|dat|muaj|jav))',
    '(?<!deri me )\\bsa\\b(?! (?:(?:(?:eshte|jane|osht|jan) )?(?:afat|dat)|zgjat|zgjas|vono|koh|dit|muaj|jav|her|provim))',
    '\\bveshtir',
    '\\bkalkulator',
    // What is allowed in the exam room.
    '\\b(?:perdor|telefon|laptop|lejohe|lejuar|libra|librin|librat|fletore|shenime|kopjo)',
    '\\blehte\\b'
  ].join('|')
);

/** Words after "provimin e ..." that still mean a whole session, not one course. */
const SESSION_WORDS = ['janar', 'shkurt', 'prill', 'qershor', 'shtator', 'tetor', 'vit', 'afat', 'semest', 'kusht'];

/** "Ku" facts are menu paths. These words ask for a date, a number or a list instead. */
const NOT_A_PLACE = ['kur', 'sa', 'cilat', 'cilet', 'cili', 'cila'];

/** Ideas that only say "this is about exams". They never decide between facts. */
const GENERIC = new Set(['provim']);
/** What a question asks about an exam session. Without one, it asks when exams are held. */
const STAGES = ['paraqit', 'orari', 'notat', 'periudha'];
/** Which session or semester. If only this is missing, the student can choose. */
const SESSIONS = new Set(['janar', 'shkurt', 'prill', 'qershor', 'shtator', 'tetor', 'veror', 'dimeror']);

function levenshtein(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const saved = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = saved;
    }
  }
  return row[b.length];
}

export function wordMatches(word: string, stem: string) {
  if (word.startsWith(stem)) return true;
  // "gjatë" (during) is one letter away from "zgjat" (lasts), but it is not a typo.
  if (word === 'gjate') return false;
  if (stem.length < 5 || word.length < stem.length - 1) return false;
  // One typo: compare the stem with the start of the word, one letter shorter or longer too.
  for (const length of [stem.length - 1, stem.length, stem.length + 1]) {
    if (levenshtein(word.slice(0, length), stem) <= 1) return true;
  }
  return false;
}

function signalled(text: string, words: string[], { stems, exact = [] }: Signals) {
  return (
    exact.some((value) => words.includes(value)) ||
    stems.some((stem) => (stem.includes(' ') ? text.includes(stem) : words.some((word) => wordMatches(word, stem))))
  );
}

export function detectIdeas(question: string) {
  const text = normalize(question);
  const words = text.split(' ').filter(Boolean);
  const found = new Set<string>();
  for (const [idea, signals] of Object.entries(IDEAS)) {
    if (signalled(text, words, signals)) found.add(idea);
  }
  // "Kur janë provimet e janarit?" asks when the exams are held.
  if (found.has('provim') && !STAGES.some((stage) => found.has(stage))) found.add('periudha');
  return found;
}

/** A new part of the sentence. What follows is not the name of the exam: "provimin nëse regjistrohem në janar". */
const NEW_CLAUSE = ['a', 'nese', 'sepse', 'qe', 'se', 'kur', 'ku', 'si', 'qysh', 'apo', 'jam', 'mund', 'mundem', 'muj', 'duhet', 'pas', 'para'];

function isCourseName(word: string) {
  return !EXAM_ORDER.includes(word) && !NOT_A_COURSE.includes(word) && !NOT_A_NAME.includes(word) && !SESSION_WORDS.some((session) => wordMatches(word, session));
}

/** "Provimin Java në janar": a capital letter right after "provimin", but not "Janar" or "FIMK". */
function namesCourse(question: string) {
  const capital = normalize(question.match(NAME_AFTER_EXAM)?.[1] ?? '');
  if (capital && isCourseName(capital)) return true;
  const between = normalize(question).match(WORDS_BEFORE_SESSION)?.[1].split(' ') ?? [];
  const end = between.findIndex((word) => NEW_CLAUSE.includes(word));
  return between.slice(0, end === -1 ? undefined : end).some(isCourseName);
}

/** Topics in the question that a fact must be tagged with before it may answer. */
export function detectTopics(question: string, ideas = detectIdeas(question)) {
  const text = normalize(question);
  const words = text.split(' ').filter(Boolean);
  const topics = new Set<string>();
  for (const [topic, signals] of Object.entries(TOPICS)) {
    if (signalled(text, words, signals)) topics.add(topic);
  }
  if (asksForSomethingElse(text, ideas)) topics.add('tjeter');
  // "Qysh me kalu provimin e janarit?" is about passing. "Nëse nuk e kaloj, kur është afati?" asks for a date,
  // and "Nuk e kalova, ku i paraqes provimet?" for a place.
  const saysPass = ['kaloj', 'kalu', 'kalova', 'kaloi', 'kaluan'].some((word) => words.includes(word));
  if (saysPass && !words.includes('kur') && !words.includes('ku')) topics.add('kalim');
  // Whole words: "te kushtet" is not "te kush".
  if (/\bte kush\b/.test(text)) topics.add('kontakt');
  // "Kujt i drejtohem për transfer?": the facts we have on these are a useful answer.
  if (['transf', 'vertetim', 'transkript'].some((idea) => ideas.has(idea))) topics.delete('kontakt');
  if (ideas.has('bursa') && !WHERE_TO_APPLY.test(text)) {
    for (const [topic, signals] of Object.entries(SCHOLARSHIP_TOPICS)) {
      if (signalled(text, words, signals)) topics.add(topic);
    }
  }
  // "Kur e kam provimin e Matematikës?" asks about one exam. We only know the whole session.
  const exam = text.match(/\bprovimi[nt]?\s+(?:i|e|te|nga|ne|per)\s+(.+)/)?.[1].split(/ (?:jam|nese) /)[0].split(' ') ?? [];
  const course = exam.find((word) => !EXAM_ORDER.includes(word) && !NOT_A_COURSE.includes(word));
  if (course && !ideas.has('paraqit') && !SESSION_WORDS.some((word) => wordMatches(course, word))) topics.add('provimi-i-lendes');
  if (ideas.has('periudha') && (COURSES.test(text) || COURSE_AFTER_EXAM.test(text) || namesCourse(question))) topics.add('provimi-i-lendes');
  // Registering a course is not registering the semester.
  if (ideas.has('regjistr') && !ideas.has('semestr') && words.some((word) => /^l[ea]nd/.test(word))) topics.add('regjistrimi-i-lendes');
  return topics;
}

/** Years named in the question, e.g. 2028 or 2026/2027. */
export function detectYears(question: string) {
  const years = new Set<number>();
  for (const match of question.matchAll(/\b(20\d{2})(?:\s*[/-]\s*(\d{2,4}))?\b/g)) {
    years.add(Number(match[1]));
    if (match[2]) years.add(match[2].length === 2 ? 2000 + Number(match[2]) : Number(match[2]));
  }
  return years;
}

export function toPublic(fact: Fact): PublicFact {
  const { id, question, answer, sourceName, sourceUrl, sourceVersion, validUntil, checked } = fact;
  return { id, question, answer, sourceName, sourceUrl, sourceVersion, validUntil, checked };
}

function yearAllowed(fact: Fact, years: Set<number>) {
  if (!years.size || !fact.years.length) return true;
  return fact.years.some((year) => years.has(year));
}

/**
 * The facts that may answer this question: confirmed, still valid, for the right year and topic, and
 * not ruled out by what the question asks for. The AI step gets only these too.
 */
export function usableFacts(question: string, options: AskOptions = {}) {
  const now = options.now ?? new Date();
  const topics = [...detectTopics(question)];
  const ideas = new Set([...detectIdeas(question), ...topics]);
  const years = detectYears(question);
  const words = normalize(question).split(' ');
  // "Kur jam në provim" says where the student is, it does not ask for a date.
  const asksForDate = /\bkur\b(?! (?:jam|jemi|hyj)\b)/.test(normalize(question)) || words.some((word) => word.startsWith('dat')) || !NOT_A_DATE.test(normalize(question));
  const asksForPlace = ideas.has('where') || !NOT_A_PLACE.some((word) => words.includes(word));

  const usable = (options.facts ?? allFacts).filter(
    (fact) =>
      (fact.checked || options.includeUnchecked) &&
      new Date(`${fact.validUntil}T23:59:59Z`) >= now &&
      yearAllowed(fact, years) &&
      topics.every((topic) => fact.tags.some((set) => set.includes(topic))) &&
      // Date facts are the ones that a "where" question rules out.
      (asksForDate || !fact.notIf?.includes('where')) &&
      (asksForPlace || !fact.id.startsWith('smu-')) &&
      !(fact.notIf ?? []).some((idea) => ideas.has(idea))
  );
  return { usable, ideas };
}

export function answerQuestion(question: string, options: AskOptions = {}): AskResult {
  if (isCrisis(question)) return { status: 'help', facts: [] };

  const { usable, ideas } = usableFacts(question, options);

  // A fact matches when every idea in one of its tag lists is in the question.
  // The most specific match wins; a tie means two facts fit and the student chooses.
  const scored = usable
    .map((fact) => ({ fact, score: Math.max(0, ...fact.tags.filter((set) => set.every((idea) => ideas.has(idea))).map((set) => set.length)) }))
    .filter((item) => item.score > 0);

  if (scored.length) {
    const best = Math.max(...scored.map((item) => item.score));
    const top = scored.filter((item) => item.score === best).map((item) => item.fact);
    if (top.length === 1) return { status: 'found', facts: [toPublic(top[0])] };
    if (top.length <= MAX_CHOICES) return { status: 'choose', facts: top.map(toPublic) };
    return { status: 'unknown', facts: [] };
  }

  // Nothing fits exactly, e.g. "Kur paraqiten provimet?" without a month. If the only
  // thing missing is which session, offer those facts (a few at most) to choose from.
  const specific = [...ideas].filter((idea) => !GENERIC.has(idea));
  if (specific.length) {
    const partial = usable.filter((fact) =>
      fact.tags.some(
        (set) => specific.every((idea) => set.includes(idea)) && set.every((idea) => ideas.has(idea) || SESSIONS.has(idea))
      )
    );
    if (partial.length >= 2 && partial.length <= MAX_CHOICES) return { status: 'choose', facts: partial.map(toPublic) };
  }

  return { status: 'unknown', facts: [] };
}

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

export type PublicFact = Pick<Fact, 'id' | 'question' | 'answer' | 'sourceName' | 'sourceUrl' | 'sourceVersion' | 'validUntil' | 'checked' | 'sample'>;

export type AskResult = { status: AskStatus; facts: PublicFact[] };

export type AskOptions = {
  includeUnchecked?: boolean;
  now?: Date;
  facts?: Fact[];
};

export const MAX_QUESTION_LENGTH = 300;
const MAX_CHOICES = 4;

/**
 * Each idea and the word beginnings that signal it. Matching is on the start of a word,
 * so "provimet", "provimeve" and "provimi" all count, and one typo is forgiven in
 * longer words ("janrit" → janar).
 */
const IDEAS: Record<string, { stems: string[]; exact?: string[] }> = {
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
  event: { stems: ['event', 'ngjarj', 'aktivitet', 'konferenc', 'workshop', 'punetori'] },
  ardhshem: { stems: ['ardhshem', 'vijne', 'vjen', 'upcoming'] },
  sondazh: { stems: ['sondazh', 'anket', 'pyetesor'] },
  // Not "zgjedh" alone: "zgjedh lëndët" means choosing courses.
  zgjedhje: { stems: ['zgjedhjet', 'zgjedhjeve', 'zgjedhje stud', 'parlament', 'kandidat', 'votim', 'votoj', 'votohet'] },
  biblioteka: { stems: ['bibliotek', 'librari'] },
  zyra: { stems: ['zyra', 'zyren', 'referent', 'administrat', 'sekretari'] },
  salla: { stems: ['salla', 'sallen', 'kabinet', 'laborator', 'amfiteat', 'klasa', 'klasen'] },
  where: { stems: [], exact: ['ku', 'si', 'where'] }
};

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

function wordMatches(word: string, stem: string) {
  if (word.startsWith(stem)) return true;
  if (stem.length < 5 || word.length < stem.length - 1) return false;
  // One typo: compare the stem with the start of the word, one letter shorter or longer too.
  for (const length of [stem.length - 1, stem.length, stem.length + 1]) {
    if (levenshtein(word.slice(0, length), stem) <= 1) return true;
  }
  return false;
}

export function detectIdeas(question: string) {
  const text = normalize(question);
  const words = text.split(' ').filter(Boolean);
  const found = new Set<string>();
  for (const [idea, { stems, exact = [] }] of Object.entries(IDEAS)) {
    if (exact.some((value) => words.includes(value))) found.add(idea);
    for (const stem of stems) {
      if (stem.includes(' ') ? text.includes(stem) : words.some((word) => wordMatches(word, stem))) {
        found.add(idea);
        break;
      }
    }
  }
  // "Kur janë provimet e janarit?" asks when the exams are held.
  if (found.has('provim') && !STAGES.some((stage) => found.has(stage))) found.add('periudha');
  return found;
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

function toPublic(fact: Fact): PublicFact {
  const { id, question, answer, sourceName, sourceUrl, sourceVersion, validUntil, checked, sample = false } = fact;
  return { id, question, answer, sourceName, sourceUrl, sourceVersion, validUntil, checked, sample };
}

function yearAllowed(fact: Fact, years: Set<number>) {
  if (!years.size || !fact.years.length) return true;
  return fact.years.some((year) => years.has(year));
}

export function answerQuestion(question: string, options: AskOptions = {}): AskResult {
  if (isCrisis(question)) return { status: 'help', facts: [] };

  const now = options.now ?? new Date();
  const ideas = detectIdeas(question);
  const years = detectYears(question);

  const usable = (options.facts ?? allFacts).filter(
    (fact) =>
      (fact.checked || options.includeUnchecked) &&
      new Date(`${fact.validUntil}T23:59:59Z`) >= now &&
      yearAllowed(fact, years) &&
      !(fact.notIf ?? []).some((idea) => ideas.has(idea))
  );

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

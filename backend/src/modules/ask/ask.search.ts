import { answerQuestion, detectYears, wordMatches, type AskOptions, type AskResult } from './ask.match.js';
import { normalize } from './ask.text.js';
import { documents as allDocuments, type DocumentSection, type UmibDocument } from './documents.js';

/**
 * Word search in the public UMIB documents, without AI. It is used only when no fact answers.
 *
 * It never writes an answer: it shows the part of the document itself, with the link. Every
 * word that matters in the question must be in that part. One word we cannot place means "Nuk e di".
 */

export type Passage = Pick<UmibDocument, 'sourceName' | 'sourceVersion' | 'validUntil' | 'checked'> & {
  id: string;
  label: string;
  title: string;
  /** Opens the PDF on the right page. */
  sourceUrl: string;
  text: string[];
  /** Positions in `text` of the points that fit the question best. */
  matches: number[];
  /** Our own words about the document or the point, never part of its text. */
  notes: string[];
};

export type SearchResult = Omit<AskResult, 'status'> & { status: AskResult['status'] | 'document'; passages: Passage[] };

export type SearchOptions = AskOptions & { documents?: UmibDocument[] };

const MAX_PASSAGES = 2;

/** What the student writes (word beginnings, whole words or phrases) and how the documents say it. */
type Concept = { stems?: string[]; exact?: string[]; phrases?: RegExp; inText: string[] };

const CONCEPTS: Concept[] = [
  // The year of study. "Vitin e parë" is answered by the point that asks for the second year.
  { phrases: /\bviti?n?t? (?:i |e |te |se )?(?:pare|dyte|trete|katert)\b/g, inText: ['vitit te dyte'] },
  // "Sa ditë zgjat konkursi?" is about the time to apply.
  { phrases: /\bsa (?:dit\w* )?zgjat\w* (?:konkurs|afat|aplikim)\w*/g, inText: ['afati i aplikimit', 'afati per aplikim'] },
  { phrases: /\bsa kohe\b/g, inText: ['dite'] },
  { phrases: /\bkush (?:e |i )?(?:ka|kane|kan) (?:te )?drejt\w*/g, inText: ['kusht', 'kriter'] },
  // "Çka duhet me dorëzu?" asks for the list of documents, not for the place.
  { phrases: /\b(?:cka|qka|cfare|qfare) (?:duhet|duhen|dyhet) (?:me |te |ta |ti )?(?:i |e )?dor[a-z]*z[a-z]*/g, inText: ['dokument'] },
  // "Ku e gjej deklaratën?" is answered by the line that says where to download it.
  { phrases: /\bku (?:\w+ )?(?:gjej|gjeje|marr|shkarko\w*)\b(?=.*\bdeklarat)/g, inText: ['shkarko'] },
  { stems: ['perserit'], inText: ['perserit'] },
  { stems: ['mesatar'], exact: ['note', 'noten', 'nota'], inText: ['mesatar'] },
  // Whole words: "kushton" (costs) is not "kusht" (condition).
  { stems: ['kriter'], exact: ['kusht', 'kushte', 'kushtet', 'kushti', 'kushtin', 'kushtit', 'kushteve'], inText: ['kusht', 'kriter'] },
  { stems: ['dokument'], exact: ['letra', 'letrat'], inText: ['dokument'] },
  { stems: ['dorez', 'dorzo'], inText: ['dorez'] },
  { stems: ['deklarat'], inText: ['deklarat'] },
  { exact: ['para', 'pare', 'euro', 'leke', 'shuma', 'shumen', 'shumes', 'lartesia', 'lartesi'], inText: ['shuma', 'shumes', 'lartesi'] },
  // "A është ende e hapur?" is about the call itself, not about the rule for its length.
  { exact: ['hapur', 'mbyllet', 'mbyllur', 'mbyllt', 'mbyll', 'skadon', 'skaduar', 'skadu', 'mbaron', 'mbaruar', 'mbaru'], inText: ['afati i aplikimit'] },
  { exact: ['kur'], stems: ['afat'], inText: ['afat'] },
  { exact: ['dit', 'dite', 'ditesh'], inText: ['dite'] },
  { stems: ['shpall'], exact: ['hapet', 'dalin', 'del'], inText: ['shpall'] },
  { stems: ['rezultat', 'fitues', 'perfitues'], inText: ['rezultat', 'perfitues'] },
  { stems: ['ankes', 'ankoh', 'ankim'], exact: ['anku', 'ankue'], inText: ['ankes'] },
  { stems: ['aplik'], inText: ['aplik'] },
  { exact: ['fimk', 'fimku', 'fimkut'], stems: ['inxhinier', 'mekanik', 'informatik', 'kompjuterik'], inText: ['mekanik'] },
  { stems: ['juridik', 'drejtesi'], inText: ['juridik'] },
  { stems: ['ekonomi'], inText: ['ekonomi'] },
  { stems: ['edukim'], inText: ['edukim'] },
  { stems: ['gjeoshkenc'], inText: ['gjeoshkenc'] },
  { stems: ['teknologji', 'ushqim'], inText: ['ushqimor'] },
  { stems: ['master'], inText: ['master'] },
  { stems: ['bachelor', 'baqelor', 'bacelor'], inText: ['bachelor'] },
  { exact: ['mbetur', 'mbetura', 'mbetun'], inText: ['te gjitha provimet'] },
  { stems: ['disiplin'], exact: ['mase', 'masa', 'masen', 'masat'], inText: ['disiplin'] }
];

/** Words that carry no topic. Any other word that is not in the document stops the answer. */
const STOPWORDS = new Set(
  (
    'a ai ajo apo asht ate ato ata bej bere besoj bo boj cila cilat cilen cilet cili cfare cka deri dhe di do drejt drejte drejten du dua duhen duhet dyhet dyhen e edhe ende eshte faleminderit flm ' +
    'fakultet fakulteti fakultetin fakultetit fakultetet gjej gjitha guxoj i isha ishte ja jam jane jap jemi jo ju juaj ka kam kane kemi keni kerkohet kerkohen kesaj kete ketij kom konkurs konkursi konkursin konkursit ku kush krejt lejohet lutem lypet lypen mjafton ' +
    'ma marr marre marrin mbi me merr merret mu mua muj mund mundem mundemi mundet na ne nen nese nevojiten nevojitet nga nje nuk o ose osht pa pas per perfitoj po por prej qe qfare qka qysh s sa se si sipas shume ' +
    'sivjet smu student studenti studentet studenteve studentit studentore studentor studente t ta tash tani te tek ti tone u umib universitar universitare universitet universiteti universitetit une vit viti vitin vitit yne'
  ).split(' ')
);

/** Too general to point to one part of a document when it is the only word left. */
const WEAK = new Set(['kur', 'aplik']);

/** What the documents do not say: how many students, why, how long the scholarship lasts, where or whether results are out, who won. */
const NOT_IN_A_DOCUMENT = /\b(?:sa student\w*|pse\b|perse\b|sa zgjat\w*(?!.*\b(?:afat|konkurs|aplik))|ku .*(?:shpall|rezultat|dalin)|a (?:u|jane|jan|kane|kan) (?:shpall|dal)|a (?:dolen|dulen)|(?:kush|cil\w*) .*fitues)/;

/** A word or idea from the question, with the word beginnings that stand for it in the document. */
type Term = { inText: string[]; weak: boolean; raw?: string };

function readTerms(question: string, subject: string[]) {
  let text = normalize(question);
  const terms = new Map<string, Term>();
  for (const { phrases, inText } of CONCEPTS) {
    if (!phrases) continue;
    const without = text.replace(phrases, ' ');
    if (without !== text) terms.set(inText[0], { inText, weak: false });
    text = without;
  }
  for (const word of text.split(' ')) {
    if (!word || /^[\d/]+$/.test(word) || subject.some((stem) => word.startsWith(stem))) continue;
    const concept =
      CONCEPTS.find(({ exact }) => exact?.includes(word)) ??
      (STOPWORDS.has(word) ? undefined : CONCEPTS.find(({ stems }) => stems?.some((stem) => wordMatches(word, stem))));
    if (concept) {
      const key = concept.inText[0];
      const weak = WEAK.has(word) || WEAK.has(key);
      terms.set(key, { inText: concept.inText, weak: weak && (terms.get(key)?.weak ?? true) });
    } else if (!STOPWORDS.has(word)) {
      terms.set(word, { inText: [], weak: false, raw: word });
    }
  }
  return [...terms.values()];
}

/** Endings that only change the form of a word: "komision-in", "caktohe-t", "bursë-s". */
const ENDINGS = new Set(['', ...'a e i u n r s t j ja je jes jen jne in it un ut et en es an at ar are ari arin ave eve ve te ne ni het hen hej uar'.split(' ')]);

/**
 * The same word with another ending, e.g. "komisionin" and "komisioni". What is left after the
 * shared beginning must be an ending in both words: "pjesshme" (part-time) is not "pjesë" (part).
 */
function sameWord(a: string, b: string) {
  if (a === b) return true;
  let shared = 0;
  while (shared < a.length && a[shared] === b[shared]) shared += 1;
  if (shared < Math.max(4, Math.ceil(Math.min(a.length, b.length) * 0.6))) return false;
  return ENDINGS.has(a.slice(shared)) && ENDINGS.has(b.slice(shared));
}

function hasTerm(text: string, term: Term) {
  // A short word such as "dy" is in many places by chance.
  if (term.raw) return term.raw.length > 3 && text.split(' ').some((word) => sameWord(word, term.raw!));
  return term.inText.some((stem) => ` ${text}`.includes(` ${stem}`));
}

function scoreSection(section: DocumentSection, terms: Term[]) {
  const title = normalize(section.title);
  const lines = section.text.map(normalize);
  if (!terms.every((term) => [title, ...lines].some((line) => hasTerm(line, term)))) return undefined;
  const scores = lines.map((line) => terms.filter((term) => hasTerm(line, term)).length);
  const best = Math.max(...scores);
  if (!best) return undefined;
  return {
    section,
    best,
    inTitle: terms.filter((term) => hasTerm(title, term)).length,
    matches: scores.flatMap((score, index) => (score === best ? [index] : []))
  };
}

function toPassage(document: UmibDocument, { section, matches }: { section: DocumentSection; matches: number[] }): Passage {
  const { remark } = section;
  const notes = document.note ? [document.note] : [];
  const points = matches.map((index) => section.text[index].split(' ')[0]);
  // Point 4.5 stands for all of 4.5.x, unless the question already fits some of them.
  if (remark?.points.some((point) => points.includes(point) && !points.some((other) => other.startsWith(`${point}.`)))) notes.push(remark.text);
  return {
    id: `${document.id}/${section.id}`,
    label: section.label,
    title: section.title,
    text: section.text,
    matches,
    notes,
    sourceName: document.sourceName,
    sourceUrl: `${document.sourceUrl}#page=${section.page}`,
    sourceVersion: document.sourceVersion,
    validUntil: document.validUntil,
    checked: document.checked
  };
}

/** At most one part from each document. Parts that fit less well than the best one are left out. */
export function searchDocuments(question: string, options: SearchOptions = {}): Passage[] {
  const text = normalize(question);
  if (NOT_IN_A_DOCUMENT.test(text)) return [];
  const now = options.now ?? new Date();
  const years = [...detectYears(question)].map(String);

  const found = (options.documents ?? allDocuments).flatMap((document) => {
    if (!document.checked && !options.includeUnchecked) return [];
    if (new Date(`${document.validUntil}T23:59:59Z`) < now) return [];
    if (!text.split(' ').some((word) => document.subject.some((stem) => word.startsWith(stem)))) return [];
    // A year the document does not mention is a question about another call.
    const content = [document.publishedOn, ...document.sections.flatMap((section) => section.text)].join(' ');
    if (!years.every((year) => content.includes(year))) return [];

    const terms = readTerms(question, document.subject);
    if (!terms.length || (terms.length === 1 && terms[0].weak)) return [];
    const [top] = document.sections
      .flatMap((section) => scoreSection(section, terms) ?? [])
      .sort((a, b) => b.best - a.best || b.inTitle - a.inTitle || a.matches.length - b.matches.length);
    return top ? [{ document, ...top }] : [];
  });

  const best = Math.max(0, ...found.map((item) => item.best));
  return found
    .filter((item) => item.best === best)
    .sort((a, b) => b.document.publishedOn.localeCompare(a.document.publishedOn))
    .slice(0, MAX_PASSAGES)
    .map((item) => toPassage(item.document, item));
}

/** Facts that match a scholarship question by one word: the menu path for applying, and the FIMK awards ("fituesit"). */
const LOOSE_FACTS = ['smu-bursa', 'fimk-arritjet'];

/**
 * Facts first. The documents are searched only when there is no fact, never for a crisis question.
 * One exception: a scholarship question that is not about applying, and only has a loose fact. Then
 * a part of the document is the better answer. Without one, the menu path answers only when the
 * question asks for nothing else, e.g. "bursa" or "Ku ka bursa?".
 */
export function answerWithDocuments(question: string, options: SearchOptions = {}): SearchResult {
  const result = answerQuestion(question, options);
  const text = normalize(question);
  const loose = /\bburs/.test(text) && !/\baplik/.test(text) && result.facts.some((fact) => LOOSE_FACTS.includes(fact.id));
  if (result.status !== 'unknown' && !loose) return { ...result, passages: [] };
  const passages = searchDocuments(question, options);
  if (passages.length) return { status: 'document', facts: [], passages };
  const asksOnlyWhere = !readTerms(question, ['burs']).length && (/\b(?:ku|si|qysh)\b/.test(text) || text.split(' ').length <= 2);
  if (loose && !(asksOnlyWhere && result.status === 'found' && result.facts[0].id === 'smu-bursa')) return { status: 'unknown', facts: [], passages };
  return { ...result, passages };
}

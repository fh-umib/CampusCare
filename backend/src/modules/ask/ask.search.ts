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
type Concept = { stems?: string[]; exact?: string[]; phrases?: RegExp; /** The phrase counts only next to this. */ needs?: RegExp; inText: string[] };

/** The line that opens the list of conditions, in the call and in the regulation. */
const CONDITIONS = ['te drejte aplikimi', 'kushtet per aplikim per burse studentore jane'];

const CONCEPTS: Concept[] = [
  // The year of study. "Vitin e parë" is answered by the point that asks for the second year.
  { phrases: /\bviti?n?t? (?:i |e |te |se )?(?:pare|dyte|trete|katert)\b/g, inText: ['vitit te dyte'] },
  // "Sa ditë zgjat konkursi?" is about the time to apply.
  { phrases: /\bsa (?:dit\w* )?zgjat\w* (?:konkurs|afat|aplikim)\w*/g, inText: ['afati i aplikimit', 'afati per aplikim'] },
  { phrases: /\bsa kohe\b/g, inText: ['dite'] },
  { phrases: /\bkush (?:e |i )?(?:ka|kane|kan) (?:te )?drejt\w*/g, inText: ['kusht', 'kriter'] },
  // "Kush mund të aplikojë?" and "A mund të aplikojnë të gjithë?" ask for the conditions.
  { phrases: /\b(?:kush|cil[ae]t student\w*)(?: (?:mun\w*|muj\w*|me|te|ta))* aplik(?:on|oj\w*|u\w*)/g, inText: CONDITIONS },
  { phrases: /\bmun\w* (?:me |te )?aplik\w* (?:te )?gjithe\b|\bte gjithe (?:student\w* )?mun\w* (?:me |te )?aplik\w*/g, inText: CONDITIONS },
  // "A mund të aplikoj tani?" and "Sa ditë kanë mbetur?" ask for the deadline. Only the time word is taken out.
  { phrases: /\b(?:ende|tani|tash|tashti|sot|hala|akoma|vone)\b(?= (?:\w+ ){0,3}aplik)/g, inText: ['afati i aplikimit'] },
  { phrases: /(?<=\baplik\w* (?:\w+ ){0,3})(?:ende|tani|tash|tashti|sot|hala|akoma|vone)\b/g, inText: ['afati i aplikimit'] },
  { phrases: /\bkam (?:ende )?kohe\b|\b(?:sa )?(?:kohe|dite?) (?:\w+ )?mbet\w*|\bmbet\w* (?:\w+ )?(?:kohe|dite?)\b/g, inText: ['afati i aplikimit'] },
  // A failed exam. "Kam met pa apliku" (missed it) is not one, so the exam must be in the question.
  { phrases: /\b(?:mbet(?:a|ur|ura|un)?|met|ngel(?:a|ur)?|rrezu\w*|ra|rane|(?:pa|nuk|s)(?: (?:e|i|kam|kom|kemi))* (?:kry\w*|kalu\w*|dhene|dhane))\b/g, needs: /\bprovim/, inText: ['te gjitha provimet'] },
  // "Nëse kemi mbet, a mundemi me apliku?" leaves the exam out, but means it.
  { phrases: /\b(?:kam|kom|kemi) (?:mbet(?:ur|un)?|met|ngel(?:ur)?|rrezu\w*)(?= (?:a|ne|ni|nje|mun\w*|muj\w*)\b|$)/g, needs: /\baplik/, inText: ['te gjitha provimet'] },
  { phrases: /\b(?:dy|tri|tre|kater|disa) (?=provim)/g, needs: /\b(?:mbet|met\b|ngel|rrezu|ra\b|rane\b|pa\b|nuk\b|s\b)/, inText: ['te gjitha provimet'] },
  // "Me 7.5" is an average, "me 7 ditë" and "deri më 7.11.2026" are not.
  { phrases: /(?<!\bderi )\b(?:me|kam) (?:[6-9]|10)(?: \d{1,2})?\b(?! (?:\d|dit|provim|kredi|ects|vit|jav|muaj))/g, inText: ['mesatar'] },
  { phrases: /\b(?:cka|qka|cfare|qfare) (?:me |mu )?(?:duhet|duhen|dyhet|vyn\w*|vyjn\w*|nevojit\w*) (?:per |me |te |ta |pas )*aplik\w*/g, inText: ['dokument'] },
  { phrases: /\b(?:cka|qka|cfare|qfare) (?:me |mu )?(?:duhet|duhen|dyhet|vyn\w*|vyjn\w*|nevojit\w*)$/g, needs: /\baplik/, inText: ['dokument'] },
  // "Çka duhet me dorëzu?" asks for the list of documents, not for the place.
  { phrases: /\b(?:cka|qka|cfare|qfare) (?:duhet|duhen|dyhet) (?:me |te |ta |ti )?(?:i |e )?dor[a-z]*z[a-z]*/g, inText: ['dokument'] },
  // "Ku e gjej deklaratën?" is answered by the line that says where to download it.
  { phrases: /\bku (?:\w+ )?(?:gjej|gjeje|marr|shkarko\w*)\b(?=.*\bdeklarat)/g, inText: ['shkarko'] },
  // "A ka bursë tash?" and "A osht hap bursa?" ask if the call is open. "Hap pas hapi" does not.
  { phrases: /\ba (?:ka|kemi)\b(?= (?:\w+ )*(?:ende|tani|tash|tashti|sot|hala|akoma)\b)/g, inText: ['afati i aplikimit'] },
  { phrases: /\b(?:eshte|osht|asht|u) hap\b(?! pas)/g, inText: ['afati i aplikimit'] },
  { stems: ['perserit'], inText: ['perserit'] },
  { stems: ['mesatar'], exact: ['note', 'noten', 'nota'], inText: ['mesatar'] },
  // Whole words: "kushton" (costs) is not "kusht" (condition).
  { stems: ['kriter'], exact: ['kusht', 'kushte', 'kushtet', 'kushti', 'kushtin', 'kushtit', 'kushteve'], inText: ['kusht', 'kriter'] },
  { stems: ['dokument'], exact: ['letra', 'letrat'], inText: ['dokument'] },
  { stems: ['dorez', 'dorzo'], inText: ['dorez'] },
  { stems: ['deklarat'], inText: ['deklarat'] },
  { exact: ['para', 'pare', 'euro', 'leke', 'shuma', 'shumen', 'shumes', 'lartesia', 'lartesi'], inText: ['shuma', 'shumes', 'lartesi'] },
  // "A është ende e hapur?" is about the call itself, not about the rule for its length.
  { exact: ['hapur', 'mbyllet', 'mbyllur', 'mbyllt', 'mbyll', 'skadon', 'skaduar', 'skadu', 'mbaron', 'mbaruar', 'mbaru', 'perfunduar', 'perfundu', 'perfundon'], inText: ['afati i aplikimit'] },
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
  { stems: ['disiplin'], exact: ['mase', 'masa', 'masen', 'masat'], inText: ['disiplin'] }
];

/** Words that carry no topic. Any other word that is not in the document stops the answer. */
const STOPWORDS = new Set(
  (
    'a ai ajo apo asht ate ato ata behet bej bere besoj bo bohet boj cila cilat cilen cilet cili cfare cka deri dhe di do drejt drejte drejten du dua duhen duhet dyhet dyhen e edhe edhepse ende eshte faleminderit flm ' +
    'fakultet fakulteti fakultetin fakultetit fakultetet gjej gjitha guxoj i isha ishte ja jam jane jap jemi jo ju juaj ka kam kane kemi keni kerkohet kerkohen kesaj kete ketij kom konkurs konkursi konkursin konkursit ku kush krejt lejohet lutem lypet lypen mjafton ' +
    'ma marr marre marrin mbi me merr merret mu mua muj mujm mujna mund mundem mundemi mundet munem munesh munet na ndihme ndihmo ndihmoni ne nen nese nevojiten nevojitet nga ni nje nuk o ose osht pa pas pasi per perfitoj po por prej pse qe qfare qka qysh s sa se shkoj si sipas shume ' +
    'sivjet smu student studenti studentet studenteve studentit studentore studentor studente t ta tash tani te tek ti tone u umib universitar universitare universitet universiteti universitetit une vit viti vitin vitit yne'
  ).split(' ')
);

/** Too general to point to one part of a document when it is the only word left. */
const WEAK = new Set(['kur', 'aplik']);

/** What the documents do not say: how many students, why, how long the scholarship lasts, where or whether results are out, who won. */
const NOT_IN_A_DOCUMENT = /\b(?:sa student\w*|(?<!\bedhe )pse\b|perse\b|sa zgjat\w*(?!.*\b(?:afat|konkurs|aplik))|ku .*(?:shpall|rezultat|dalin)|a (?:u|jane|jan|kane|kan) (?:shpall|dal)|a (?:dolen|dulen)|(?:kush|cil\w*) .*fitues)/;

/** What can stop a student from getting a scholarship. */
const OBSTACLES = ['perserit', 'te gjitha provimet', 'disiplin'];

/** A word or idea from the question, with the word beginnings that stand for it in the document. */
type Term = { inText: string[]; weak: boolean; raw?: string };

function readTerms(question: string, subject: string[]) {
  const asked = normalize(question);
  let text = asked;
  const terms = new Map<string, Term>();
  for (const { phrases, needs, inText } of CONCEPTS) {
    if (!phrases || (needs && !needs.test(asked))) continue;
    const without = text.replace(phrases, ' ');
    if (without !== text) terms.set(inText[0], { inText, weak: false });
    text = without;
  }
  for (const word of new Set(text.split(' '))) {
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
  // "A mund të aplikoj në master?" asks for the conditions, not for any line about the master.
  if (terms.has('aplik') && terms.size > 1 && [...terms.keys()].every((key) => ['aplik', 'master', 'bachelor'].includes(key))) {
    terms.set(CONDITIONS[0], { inText: CONDITIONS, weak: false });
  }
  // "A mund të aplikoj me mesatare 7?" is about the average. Applying matters only next to a date or a number of days.
  if (terms.size > 1 && !terms.has('afat') && !terms.has('dite')) terms.delete('aplik');
  // "Tani" next to a condition says nothing more: "A mund të aplikoj tani me mesatare 7?".
  if ([...OBSTACLES, 'mesatar'].some((key) => terms.has(key))) terms.delete('afati i aplikimit');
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

/** With no matches the whole part is the answer, so its remark is shown too. */
export function toPassage(document: UmibDocument, { section, matches }: { section: DocumentSection; matches: number[] }): Passage {
  const { remark } = section;
  const notes = document.note ? [document.note] : [];
  const points = matches.map((index) => section.text[index].split(' ')[0]);
  // Point 4.5 stands for all of 4.5.x, unless the question already fits some of them.
  const fits = remark?.points.some((point) => points.includes(point) && !points.some((other) => other.startsWith(`${point}.`)));
  if (remark && (fits || !matches.length)) notes.push(remark.text);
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

/** Confirmed, still valid, and not about a year the document does not mention: that is a question about another call. */
export function documentAllowed(document: UmibDocument, question: string, options: SearchOptions = {}) {
  if (NOT_IN_A_DOCUMENT.test(normalize(question))) return false;
  if (!document.checked && !options.includeUnchecked) return false;
  if (new Date(`${document.validUntil}T23:59:59Z`) < (options.now ?? new Date())) return false;
  const content = [document.publishedOn, ...document.sections.flatMap((section) => section.text)].join(' ');
  return [...detectYears(question)].every((year) => content.includes(String(year)));
}

/** At most one part from each document. Parts that fit less well than the best one are left out. */
export function searchDocuments(question: string, options: SearchOptions = {}): Passage[] {
  const text = normalize(question);
  const found = (options.documents ?? allDocuments).flatMap((document) => {
    if (!documentAllowed(document, question, options)) return [];
    if (!text.split(' ').some((word) => document.subject.some((stem) => word.startsWith(stem)))) return [];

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

/** The exam dates do not answer "A mund të aplikoj për bursë pasi i kam dhënë provimet në shtator?". */
function isLoose(factId: string, text: string) {
  return LOOSE_FACTS.includes(factId) || (/\baplik/.test(text) && factId.endsWith('-provimet'));
}

/** "Ku aplikoj?" and "Qysh me apliku?": the question word belongs to applying. In "Aplikova, si ankohem?" it does not. */
const HOW_TO_APPLY = /\b(ku|si|qysh)(?: (?:mun\w*|muj\w*|duhet|do|une|me|te|ta|e|bej|behet|bohet|gjendet|gjej|plotesoj|plotesohet))* aplik/;

/** "Bursë Erasmus", "bursë në Gjermani", "dy bursa": our menu path is only for the one scholarship of UMIB. */
function asksForOtherScholarship(text: string, terms: Term[]) {
  if (/\b(?:dy|tri|disa) burs/.test(text)) return true;
  const next = text.match(/\bburs\w*(?: (?:ne|te|e|nga|per|se))? (\w+)/)?.[1];
  // "Hap pas hapi" and "nga telefoni" say how to apply, not which scholarship.
  return terms.some((term) => term.raw !== undefined && term.raw === next && !/^(?:hap|telefon)/.test(next));
}

/** The menu path in SMU answers how to apply, or a question that asks for nothing else: "bursa", "Dua të aplikoj për bursë". */
function asksForMenuPath(question: string, text: string) {
  const terms = readTerms(question, ['burs', 'aplik']);
  if (asksForOtherScholarship(text, terms)) return false;
  const how = text.match(HOW_TO_APPLY)?.[1];
  // "Ku" asks for the place. "Si mund të aplikoj nëse e kam përsërit vitin?" asks whether it is allowed.
  if (how) return how === 'ku' || !terms.some((term) => OBSTACLES.includes(term.inText[0]));
  const aboutApplying = /\b(?:ku|si|qysh|aplik\w*)\b/.test(text) || text.split(' ').length <= 2;
  return aboutApplying && terms.length === 0;
}

/**
 * Facts first. The documents are searched only when there is no fact, never for a crisis question.
 * One exception: a scholarship question that only has a loose fact. If it does not ask for the menu
 * path, a part of the document answers it, or nothing does.
 */
export function answerWithDocuments(question: string, options: SearchOptions = {}): SearchResult {
  const result = answerQuestion(question, options);
  const text = normalize(question);
  const loose = /\bburs/.test(text) && result.facts.some((fact) => isLoose(fact.id, text));
  const menuPath = result.status === 'found' && result.facts[0].id === 'smu-bursa' && asksForMenuPath(question, text);
  if (result.status !== 'unknown' && (!loose || menuPath)) return { ...result, passages: [] };
  const passages = searchDocuments(question, options);
  return { status: passages.length ? 'document' : 'unknown', facts: [], passages };
}

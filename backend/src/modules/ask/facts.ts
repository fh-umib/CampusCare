/**
 * Verified facts for "Pyet CampusCare" (A4). Source of truth: Anila/K1-FAKTET.md.
 *
 * The assistant never writes a date itself. It only picks one of these facts, and the
 * answer text below is shown exactly as written here.
 *
 * `checked` becomes true only after a second person has compared the fact with the
 * source (task T6). Unchecked facts are never served in production.
 *
 * `tags` lists the ideas a question must contain for this fact to match. Several lists
 * mean "any of these". `notIf` lists ideas that rule the fact out. The ideas themselves
 * are defined in ask.match.ts.
 */

export type Fact = {
  id: string;
  question: string;
  answer: string;
  tags: string[][];
  notIf?: string[];
  years: number[];
  sourceName: string;
  sourceUrl: string;
  sourceVersion: string;
  validUntil: string;
  checked: boolean;
  /** A made-up example for the demo. Shown only with the demo switch, always marked. */
  sample?: boolean;
};

const CALENDAR = {
  sourceName: 'Kalendari akademik 2026/2027, UMIB',
  sourceUrl: 'https://umib.net/wp-content/uploads/2026/12/KALENDARI-2026-2027.pdf',
  sourceVersion: 'versioni i publikuar në dhjetor 2026, lexuar më 15.12.2026',
  validUntil: '2027-09-30',
  checked: false
} as const;

const SMU_GUIDE = {
  sourceName: 'Udhëzuesi ynë për SMU-në',
  sourceUrl: 'https://smu.umib.net',
  sourceVersion: 'draft, 15.12.2026, rruga ende pa u konfirmuar në SMU',
  validUntil: '2027-09-30',
  checked: false
} as const;

// FIMK achievements: the same text as the museum (frontend/src/pages/museum/museumContent.ts),
// each with its umib.net article. No names of people, as in the museum.
const ACHIEVEMENT = {
  sourceName: 'umib.net, lajmet e FIMK-së',
  validUntil: '2027-09-30',
  checked: false
} as const;

// Facts about CampusCare itself: where to find something in the app.
const IN_APP = {
  sourceName: 'CampusCare',
  sourceVersion: 'demo, dhjetor 2026',
  validUntil: '2027-09-30',
  checked: false
} as const;

// Campus plan: EXAMPLES ONLY until Anila and Greza walk the building (Anila/K2-KAMPUSI.md).
// Replace each one with what is really on the door, then set sample: false.
const CAMPUS_SAMPLE = {
  sourceName: 'Plani i kampusit (K2), ende pa u plotësuar',
  sourceUrl: '/pyet',
  sourceVersion: 'shembull për demo',
  validUntil: '2027-09-30',
  checked: false,
  sample: true
} as const;

// Date facts are about "when", so a "where/how" question rules them out.
const WHEN = ['where'];

export const facts: Fact[] = [
  // Afati i janarit
  { id: 'jan-paraqitja', question: 'Kur paraqiten provimet e janarit?', answer: 'Provimet e afatit të janarit paraqiten nga 19.01.2027 deri më 30.01.2027.', tags: [['paraqit', 'janar']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'jan-orari', question: 'Kur del orari i provimeve të janarit?', answer: 'Orari i provimeve të janarit shpallet më 18.01.2027.', tags: [['orari', 'janar']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'jan-provimet', question: 'Kur mbahen provimet e afatit të janarit?', answer: 'Provimet e afatit të janarit mbahen nga 02.02.2027 deri më 27.02.2027.', tags: [['periudha', 'janar']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'jan-notat', question: 'Deri kur vendosen notat e janarit në SMU?', answer: 'Notat e afatit të janarit vendosen në SMU deri më 06.03.2027.', tags: [['notat', 'janar']], notIf: WHEN, years: [2027], ...CALENDAR },

  // Semestri
  { id: 'semestri-veror', question: 'Kur fillon dhe mbaron semestri veror?', answer: 'Semestri veror zgjat nga 16.02.2027 deri më 31.05.2027.', tags: [['semestr', 'veror']], notIf: WHEN, years: [2027], ...CALENDAR },

  // Afati i prillit
  { id: 'prill-provimet', question: 'Kur është afati i prillit?', answer: 'Afati i prillit (dy provime) mbahet nga 20.04.2027 deri më 30.04.2027.', tags: [['periudha', 'prill']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'prill-paraqitja', question: 'Kur paraqiten provimet e prillit?', answer: 'Provimet e prillit paraqiten nga 12.04.2027 deri më 19.04.2027.', tags: [['paraqit', 'prill']], notIf: WHEN, years: [2027], ...CALENDAR, sourceVersion: `${CALENDAR.sourceVersion}. Kalendari shkruan "12.4.2026"; viti i saktë është 2027` },
  { id: 'prill-orari', question: 'Kur del orari i provimeve të prillit?', answer: 'Orari i provimeve të prillit shpallet më 05.04.2027.', tags: [['orari', 'prill']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'prill-notat', question: 'Kur vendosen notat e prillit në SMU?', answer: 'Notat e afatit të prillit vendosen në SMU nga 20.04.2027 deri më 04.05.2027.', tags: [['notat', 'prill']], notIf: WHEN, years: [2027], ...CALENDAR },

  // Afati i qershorit
  { id: 'qershor-provimet', question: 'Kur është afati i qershorit?', answer: 'Provimet e afatit të qershorit mbahen nga 01.06.2027 deri më 30.06.2027.', tags: [['periudha', 'qershor']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'qershor-paraqitja', question: 'Kur paraqiten provimet e qershorit?', answer: 'Provimet e qershorit paraqiten nga 18.05.2027 deri më 29.05.2027.', tags: [['paraqit', 'qershor']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'qershor-orari', question: 'Kur del orari i provimeve të qershorit?', answer: 'Orari i provimeve të qershorit shpallet më 25.05.2027.', tags: [['orari', 'qershor']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'qershor-notat', question: 'Kur vendosen notat e qershorit në SMU?', answer: 'Notat e afatit të qershorit vendosen në SMU nga 01.06.2027 deri më 11.07.2027.', tags: [['notat', 'qershor']], notIf: WHEN, years: [2027], ...CALENDAR },

  // Afati i shtatorit
  { id: 'shtator-provimet', question: 'Kur është afati i shtatorit?', answer: 'Provimet e afatit të shtatorit mbahen nga 01.09.2027 deri më 30.09.2027.', tags: [['periudha', 'shtator']], notIf: [...WHEN, 'transf'], years: [2027], ...CALENDAR },
  { id: 'shtator-paraqitja', question: 'Kur paraqiten provimet e shtatorit?', answer: 'Provimet e shtatorit paraqiten nga 16.08.2027 deri më 27.08.2027.', tags: [['paraqit', 'shtator']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'shtator-orari', question: 'Kur del orari i provimeve të shtatorit?', answer: 'Orari i provimeve të shtatorit shpallet më 25.08.2027.', tags: [['orari', 'shtator']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'shtator-notat', question: 'Kur vendosen notat e shtatorit në SMU?', answer: 'Notat e afatit të shtatorit vendosen në SMU nga 02.09.2027 deri më 02.10.2027.', tags: [['notat', 'shtator']], notIf: WHEN, years: [2027], ...CALENDAR },

  // Afati i tetorit (për kusht)
  { id: 'tetor-kusht', question: 'Kur ishte afati për kusht në tetor?', answer: 'Afati për kusht (dy provime): paraqitja 13.10 – 20.10.2026, provimet 20.10 – 26.10.2026.', tags: [['kusht'], ['tetor']], notIf: [...WHEN, 'transf'], years: [2026], ...CALENDAR },

  // Regjistrimi i semestrit
  { id: 'regjistrimi-veror', question: 'Kur regjistrohet semestri veror?', answer: 'Semestri veror regjistrohet nga 15.02.2027 deri më 03.03.2027.', tags: [['regjistr', 'semestr', 'veror'], ['regjistr', 'veror']], notIf: [...WHEN, 'transf'], years: [2027], ...CALENDAR },
  { id: 'regjistrimi-dimeror', question: 'Kur regjistrohej semestri dimëror?', answer: 'Semestri dimëror u regjistrua nga 01.10.2026 deri më 29.10.2026.', tags: [['regjistr', 'dimeror']], notIf: [...WHEN, 'transf'], years: [2026], ...CALENDAR },

  // Transferi
  { id: 'transfer-shkurt-aplikimi', question: 'Kur aplikoj për transfer në shkurt?', answer: 'Për transfer në afatin e shkurtit aplikohet nga 02.02.2027 deri më 11.02.2027.', tags: [['transf', 'shkurt']], notIf: [...WHEN, 'vendim', 'regjistr'], years: [2027], ...CALENDAR },
  { id: 'transfer-shkurt-vendimet', question: 'Kur dalin vendimet për transfer në shkurt?', answer: 'Vendimet për transfer (afati i shkurtit) nxirren nga 15.02.2027 deri më 22.02.2027.', tags: [['transf', 'vendim', 'shkurt']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'transfer-shkurt-regjistrimi', question: 'Kur regjistrohem pas transferit në shkurt?', answer: 'Pas transferit të shkurtit, regjistrimi i semestrit dhe fotografimi bëhen më 25 dhe 26.02.2027.', tags: [['transf', 'regjistr', 'shkurt']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'transfer-shtator-aplikimi', question: 'Kur aplikoj për transfer në shtator?', answer: 'Për transfer në afatin e shtatorit aplikohet nga 01.09.2027 deri më 14.09.2027.', tags: [['transf', 'shtator']], notIf: [...WHEN, 'vendim', 'regjistr'], years: [2027], ...CALENDAR },
  { id: 'transfer-shtator-vendimet', question: 'Kur dalin vendimet për transfer në shtator?', answer: 'Vendimet për transfer (afati i shtatorit) nxirren nga 15.09.2027 deri më 21.09.2027.', tags: [['transf', 'vendim', 'shtator']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'transfer-shtator-regjistrimi', question: 'Kur regjistrohem pas transferit në shtator?', answer: 'Pas transferit të shtatorit, regjistrimi i semestrit dhe fotografimi bëhen më 24 dhe 25.09.2027.', tags: [['transf', 'regjistr', 'shtator']], notIf: WHEN, years: [2027], ...CALENDAR },
  { id: 'transfer-kushtet', question: 'Kush i bën njoftimet dhe kushtet e transferit?', answer: 'Njoftimet dhe kushtet e transferit i bëjnë njësitë akademike, pra fakulteti yt.', tags: [['transf', 'kusht'], ['transf', 'njoftim']], years: [], ...CALENDAR },

  // Planprogrami dhe festat
  { id: 'planprogrami', question: 'Kur mund ta ndërroj planprogramin?', answer: 'Kërkesa për ndërrimin e planprogramit në të njëjtin drejtim bëhej nga 05.10.2026 deri më 15.10.2026. Vendimet dilnin deri më 26.10.2026.', tags: [['planprogram']], notIf: WHEN, years: [2026], ...CALENDAR },
  { id: 'festat', question: 'Ku i shoh festat zyrtare?', answer: 'Kalendari i UMIB-së nuk i liston festat. Shiko njoftimin zyrtar në rks-gov.net.', tags: [['festa']], notIf: ['mesim', 'periudha', 'paraqit'], years: [], ...CALENDAR },

  // Udhëzuesit për SMU-në (ku, jo kur)
  { id: 'smu-paraqitja', question: 'Ku i paraqes provimet në SMU?', answer: 'Në SMU: Lëndët → Paraqit provimet.', tags: [['where', 'paraqit']], years: [], ...SMU_GUIDE },
  { id: 'smu-transkripta', question: 'Ku e shoh transkriptën?', answer: 'Në SMU: Lëndët → Transkripta e notave.', tags: [['transkript'], ['where', 'notat']], years: [], ...SMU_GUIDE },
  { id: 'smu-vertetimi', question: 'Ku e marr vërtetimin?', answer: 'Në SMU: Shkarko → Vërtetimi ONLINE.', tags: [['vertetim']], years: [], ...SMU_GUIDE },
  { id: 'smu-materialet', question: 'Ku janë materialet e profesorit?', answer: 'Në SMU: Shkarko → Shkarko materialet mësimore.', tags: [['material']], years: [], ...SMU_GUIDE },
  { id: 'smu-syllabusi', question: 'Ku është syllabusi?', answer: 'Në SMU: Shkarko → Syllabusi.', tags: [['syllabus']], years: [], ...SMU_GUIDE },
  { id: 'smu-bursa', question: 'Ku aplikoj për bursë?', answer: 'Në SMU: Njoftimet/Tjera → Apliko për bursë.', tags: [['bursa']], years: [], ...SMU_GUIDE },
  { id: 'smu-orari', question: 'Ku është orari i provimeve?', answer: 'Në SMU: Orari → Orari i provimeve.', tags: [['where', 'orari']], notIf: ['mesim'], years: [], ...SMU_GUIDE },

  // Arritjet e FIMK-së (historia dhe të rejat). Same text as the museum.
  { id: 'fimk-arritjet', question: 'Çfarë kanë fituar studentët e FIMK-së?', answer: 'Disa nga arritjet e fundit: SheSafe Online Regional Hackathon, vendi i parë (2026); Hackathoni i KRU “Mitrovica”, vendi i dytë (2026); Kosovo AI Hackathon, vendi i dytë dhe i tretë (2026); Prishtina Innovate Healthcare Hackathon, çmimi “Best Business Idea” (2025); Kosovo Cyber Challenge, vendi i parë (2021). Secila ka lajmin e vet te Muzeu i FIMK-së.', tags: [['fitore']], years: [], ...ACHIEVEMENT, sourceUrl: 'https://umib.net', sourceVersion: '5 lajme në umib.net, 2021–2026, të lexuara për muzeun në dhjetor 2026' },
  { id: 'fimk-shesafe', question: 'Çfarë fitoi FIMK në SheSafe Hackathon?', answer: 'Vendin e parë në SheSafe Online Regional Hackathon (dhjetor 2026), me SHEild: një prototip që duket si kalkulator, por në një menu të fshehur u jep grave dhe vajzave udhëzime dhe mënyrë për të kërkuar mbështetje. Në finale ishin 18 projekte nga gjashtë vende.', tags: [['shesafe'], ['shesafe', 'fitore']], years: [2026], ...ACHIEVEMENT, sourceUrl: 'https://umib.net/studentet-e-fimk-ut-fitojne-vendin-e-pare-ne-shesafe-online-regional-hackathon-me-projektin-sheild/', sourceVersion: 'lajm i 02.12.2026' },
  { id: 'fimk-kru', question: 'Çfarë fitoi FIMK në hackathonin e KRU “Mitrovica”?', answer: 'Vendin e dytë (nëntor 2026). Studentë të vitit të parë, në ekip me studentë nga universitete të tjera, propozuan zgjidhje me të dhëna për ta ulur ujin e pafaturuar.', tags: [['kru'], ['kru', 'fitore']], years: [2026], ...ACHIEVEMENT, sourceUrl: 'https://umib.net/studentet-e-fimk-fitojne-vendin-e-dyte-ne-hackathonin-e-kru-mitrovica/', sourceVersion: 'lajm i 17.11.2026' },
  { id: 'fimk-kosovo-ai', question: 'Çfarë fitoi FIMK në Kosovo AI Hackathon?', answer: 'Dy ekipe të FIMK-së zunë vendin e dytë dhe të tretë në kategorinë “AI for Business” (tetor 2026).', tags: [['kosovoai'], ['kosovoai', 'fitore']], years: [2026], ...ACHIEVEMENT, sourceUrl: 'https://umib.net/studentet-e-fimk-ut-fitojne-vendin-e-dyte-dhe-te-trete-ne-kosovo-ai-hackathon/', sourceVersion: 'lajm i 05.10.2026' },
  { id: 'fimk-healthcare', question: 'Çfarë fitoi FIMK në Prishtina Innovate Healthcare Hackathon?', answer: 'Çmimin “Best Business Idea” (prill 2025), për idenë e një roboti humanoid si asistent digjital për shëndetin.', tags: [['healthcare'], ['healthcare', 'fitore']], years: [2025], ...ACHIEVEMENT, sourceUrl: 'https://umib.net/tre-studente-te-fimk-ut-shperblehen-me-cmimin-best-business-idea/', sourceVersion: 'lajm i 11.04.2025' },
  // Eventet, sondazhet, zgjedhjet: where to find them in CampusCare.
  { id: 'app-eventet', question: 'Ku i gjej hakatonet dhe eventet që vijnë?', answer: 'Hakatonet dhe eventet që vijnë janë te faqja “Hakatone dhe evente” në CampusCare (menyja Bashkohu). Aty krijon ose gjen ekip dhe kërkon të bashkohesh.', tags: [['event'], ['fitore', 'ardhshem']], years: [], ...IN_APP, sourceUrl: '/opportunities' },
  { id: 'app-sondazhet', question: 'Ku janë sondazhet?', answer: 'Sondazhet e hapura janë te faqja “Sondazhet”. Përgjigjet janë anonime dhe rezultatet shfaqen vetëm kur kanë votuar të paktën 5 veta.', tags: [['sondazh']], years: [], ...IN_APP, sourceUrl: '/sondazhet' },
  { id: 'app-zgjedhjet', question: 'Kur janë zgjedhjet studentore?', answer: 'Datat zyrtare të zgjedhjeve studentore nuk janë ende në burimet tona, prandaj nuk po i hamendësojmë. Kur të shpallen, i gjen te Sondazhet → Zgjedhjet studentore dhe te Njoftimet. Votimi nuk bëhet në CampusCare.', tags: [['zgjedhje']], years: [], ...IN_APP, sourceUrl: '/sondazhet' },

  // Plani i kampusit: SHEMBUJ.
  { id: 'kampus-biblioteka', question: 'Ku është biblioteka?', answer: 'SHEMBULL, jo e vërtetë: “Biblioteka është në katin përdhes, majtas nga hyrja kryesore.” Kështu do të duket përgjigja kur ta plotësojmë planin e kampusit.', tags: [['biblioteka']], years: [], ...CAMPUS_SAMPLE },
  { id: 'kampus-zyra', question: 'Ku është zyra e studentëve?', answer: 'SHEMBULL, jo e vërtetë: “Zyra e studentëve është në katin e parë, dera e tretë djathtas nga shkallët.” Kështu do të duket përgjigja kur ta plotësojmë planin e kampusit.', tags: [['zyra']], years: [], ...CAMPUS_SAMPLE },
  { id: 'kampus-salla', question: 'Ku është salla ose kabineti?', answer: 'SHEMBULL, jo e vërtetë: “Salla S105 është në katin e parë, shkallët majtas nga hyrja, dera e tretë djathtas.” Për çdo sallë e kabinet do të tregojmë katin dhe rrugën, sapo ta plotësojmë planin e kampusit.', tags: [['salla']], years: [], ...CAMPUS_SAMPLE },

  { id: 'fimk-cyber', question: 'Çfarë fitoi FIMK në Kosovo Cyber Challenge?', answer: 'Vendin e parë në garën kombëtare për siguri kibernetike (qershor 2021), nga studentë të Informatikës Inxhinierike.', tags: [['cyber'], ['cyber', 'fitore']], years: [2021], ...ACHIEVEMENT, sourceUrl: 'https://umib.net/studentet-e-informatikes-inxhinierike-fitues-te-gares-per-siguri-kibernitike/', sourceVersion: 'lajm i 22.06.2021' }
];

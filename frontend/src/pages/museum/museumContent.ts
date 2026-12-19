// Content for the museum prototype (M0).
// Rules (Genti/MEGA-PLANI.md, section 7):
// - Every achievement has a public source. We show the source's headline facts in our own short words and link to it.
// - No personal names until the people give consent. The source page may name them; we do not copy names here.
// - Photos: one per achievement, from the same public article or post that is its source (Genti, #74).
//   Shown straight from the source site (not copied into this repo), with "Foto: <source>" and a link under it.
//   Alt texts describe the scene without names. "Hiqe këtë" stays on every exhibit.
// - Nothing from CampusCare's private data (stress, mood, Silent Help, chats) ever appears in the museum.

export type MuseumAchievement = {
  id: string;
  year: number;
  /** Date of the source article, ISO yyyy-mm-dd. */
  sourceDate: string;
  title: string;
  result: string;
  /** One sentence for the exhibit card. The full summary opens on click. */
  lead: string;
  /** Simple drawing, shown only if the photo cannot load. */
  art: 'shield' | 'water' | 'ai' | 'health' | 'lock';
  /** Photo from the source article itself, loaded from umib.net. */
  photo: { url: string; alt: string; position?: string };
  summary: string;
  tags: string[];
  sourceUrl: string;
  sourceName: string;
};

export const FACULTY = {
  shortName: 'FIMK',
  name: 'Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike',
  // Albanian genitive, for "...e Fakultetit të ...".
  nameOf: 'Fakultetit të Inxhinierisë Mekanike dhe Kompjuterike',
  university: 'Universiteti “Isa Boletini” në Mitrovicë'
};

// Shown at the entrance and in the footer.
export const PROTOTYPE_NOTICE = 'Ky është prototip i studentëve të ekipit CampusCare, jo faqe zyrtare e UMIB-së.';

// "Hiqe këtë": anyone in an item, or who has a reason, can ask us to remove it. We remove it within 48 hours.
// The contact must be a team address, never a personal one. Until the team has its own email address,
// requests go to the project's GitHub. The link carries only the item's title, nothing about the visitor.
export const REMOVAL_REQUEST = {
  hours: 48,
  contactLabel: 'faqja e projektit në GitHub',
  url: (itemTitle: string) =>
    `https://github.com/fh-umib/CampusCare/issues/new?title=${encodeURIComponent(`Hiqe nga muzeu: ${itemTitle}`)}`
};

export const ACHIEVEMENTS: MuseumAchievement[] = [
  {
    id: 'blockjump-2026',
    year: 2026,
    sourceDate: '2026-12-19',
    title: 'BlockJump Open Innovation Challenges',
    result: 'Vendi i parë, sfida e Compellio-s',
    lead: 'Diplomark: diplomat kontrollohen në blockchain me një skanim të kodit QR.',
    art: 'lock',
    photo: { url: 'https://media.licdn.com/dms/image/v2/D4D22AQGp89Ed2LucVg/feedshare-image-high-res/B4DaKPUkPWJYAY-/0/1797700863727?e=2147483647&v=beta&t=zPA4nBLHVbA3pxtyPFq2YiFUZaLzILyQNNax1EXTR_k', alt: 'Ekipi fitues në skenën e BlockJump Open Innovation Challenges', position: 'center 45%' },
    summary:
      'Në Kosovë diplomat e falsifikuara janë problem real, dhe punëdhënësi s\'ka mënyrë të shpejtë t\'i kontrollojë. Ekipi ndërtoi Diplomark: shkolla e lëshon certifikatën dhe ajo regjistrohet në blockchain. Kushdo e skanon kodin QR, dhe shfletuesi e krahason PDF-në me regjistrin. Nëse ndryshon qoftë një bajt, sistemi e tregon menjëherë. Certifikatat e anuluara shfaqen si të anuluara, dhe punëdhënësi mund të kontrollojë shumë diploma njëherësh nga një skedar Excel.',
    tags: ['Blockchain', 'Diplomat', 'Kombëtare'],
    sourceUrl: 'https://www.linkedin.com/posts/fluturahyseni_blockjump-blockchain-compellio-ugcPost-7540103935437697024-oCh9/',
    sourceName: 'LinkedIn'
  },
  {
    id: 'edth-prishtina-2026',
    year: 2026,
    sourceDate: '2026-11-23',
    title: 'EDTH Prishtina 2026',
    result: 'Vendi i parë',
    lead: 'SAGE: agjentë të inteligjencës artificiale që e ndihmojnë operatorin të gjejë sulmet kibernetike.',
    art: 'ai',
    photo: { url: 'https://umib.net/wp-content/uploads/2026/11/IMG_1911.jpg', alt: 'Ekipi fitues me çekun e çmimit të parë në EDTH Prishtina 2026', position: 'center 35%' },
    summary:
      'Ekipi “SAGE Rangers” fitoi kategorinë e mbrojtjes kibernetike të infrastrukturës kritike me ndihmën e inteligjencës artificiale, me çmim prej 2 000 eurosh. SAGE i lidh sinjalizimet që i përkasin të njëjtit incident dhe i jep operatorit një raport të përmbledhur. Punon krejtësisht në pajisjet lokale, pa internet, dhe çdo veprim e miraton operatori. Në prova zbuloi 97% të sulmeve të simuluara. Ishte gara e parë e këtij lloji në Kosovë, me rreth 200 pjesëmarrës nga pesë shtete.',
    tags: ['Siguri kibernetike', 'AI', 'Ndërkombëtare'],
    sourceUrl: 'https://umib.net/studentet-e-uibm-fitojne-vendin-e-pare-ne-edth-prishtina-2026/',
    sourceName: 'umib.net'
  },
  {
    id: 'shesafe-2026',
    year: 2026,
    sourceDate: '2026-12-02',
    title: 'SheSafe Online Regional Hackathon',
    result: 'Vendi i parë',
    lead: 'Një aplikacion që duket si kalkulator, por fsheh udhëzime dhe mbështetje për gratë dhe vajzat.',
    art: 'shield',
    photo: { url: 'https://umib.net/wp-content/uploads/2026/12/1796057388523.jpeg', alt: 'Posteri zyrtar i SheSafe Online Hackathon, me pjesëmarrësit në një takim online', position: 'center 12%' },
    summary:
      'Një ekip studentesh të FIMK-së fitoi me SHEild: një prototip që duket si kalkulator, por që në një menu të fshehur u jep grave dhe vajzave udhëzime dhe mënyrë për të kërkuar mbështetje pa rënë në sy. Në finale ishin 18 projekte nga gjashtë vende të Ballkanit Perëndimor.',
    tags: ['Siguria', 'Mirëqenia', 'Rajonale'],
    sourceUrl:
      'https://umib.net/studentet-e-fimk-ut-fitojne-vendin-e-pare-ne-shesafe-online-regional-hackathon-me-projektin-sheild/',
    sourceName: 'umib.net'
  },
  {
    id: 'kru-mitrovica-2026',
    year: 2026,
    sourceDate: '2026-11-17',
    title: 'Hackathoni i KRU “Mitrovica”',
    result: 'Vendi i dytë',
    lead: 'Zgjidhje me të dhëna për ta ulur ujin e pafaturuar në Mitrovicë.',
    art: 'water',
    photo: { url: 'https://umib.net/wp-content/uploads/2026/11/kru-hackathon-1.jpeg', alt: 'Ekipi i FIMK-së prezanton projektin e vet në ekran gjatë hackathonit të KRU “Mitrovica”' },
    summary:
      'Studentë të vitit të parë të Shkencave Kompjuterike dhe Inxhinierisë, në një ekip me studentë nga universitete të tjera, propozuan zgjidhje të bazuara në të dhëna për ta ulur ujin e pafaturuar, sfida që e vendosi kompania e ujësjellësit.',
    tags: ['Komuniteti', 'Të dhënat', 'Mitrovicë'],
    sourceUrl: 'https://umib.net/studentet-e-fimk-fitojne-vendin-e-dyte-ne-hackathonin-e-kru-mitrovica/',
    sourceName: 'umib.net'
  },
  {
    id: 'kosovo-ai-2026',
    year: 2026,
    sourceDate: '2026-10-05',
    title: 'Kosovo AI Hackathon',
    result: 'Vendi i dytë dhe i tretë',
    lead: 'Dy ekipe, dy vende në podium, në kategorinë “AI for Business”.',
    art: 'ai',
    photo: { url: 'https://umib.net/wp-content/uploads/2026/10/G3-6083-scaled.jpg', alt: 'Ekipet fituese dhe organizatorët në një foto të përbashkët në Kosovo AI Hackathon', position: 'center 55%' },
    summary:
      'Dy ekipe të FIMK-së zunë vendin e dytë dhe të tretë në kategorinë “AI for Business”. Për tri ditë ndërtuan prototipe me inteligjencë artificiale për probleme reale.',
    tags: ['AI', 'Kombëtare'],
    sourceUrl: 'https://umib.net/studentet-e-fimk-ut-fitojne-vendin-e-dyte-dhe-te-trete-ne-kosovo-ai-hackathon/',
    sourceName: 'umib.net'
  },
  {
    id: 'healthcare-2025',
    year: 2025,
    sourceDate: '2025-04-11',
    title: 'Prishtina Innovate Healthcare Hackathon',
    result: 'Çmimi “Best Business Idea”',
    lead: 'Ideja e një roboti humanoid si asistent digjital për shëndetin.',
    art: 'health',
    photo: { url: 'https://umib.net/wp-content/uploads/2025/04/FIMK.jpeg', alt: 'Tre studentët e FIMK-së të ulur pranë robotit humanoid në Prishtina Innovate Healthcare Hackathon' },
    summary:
      'Tre studentë të Shkencave Kompjuterike dhe Inxhinierisë u shpërblyen për idenë e një roboti humanoid si asistent digjital për shëndetin.',
    tags: ['Shëndeti', 'Robotika'],
    sourceUrl: 'https://umib.net/tre-studente-te-fimk-ut-shperblehen-me-cmimin-best-business-idea/',
    sourceName: 'umib.net'
  },
  {
    id: 'cyber-challenge-2021',
    year: 2021,
    sourceDate: '2021-06-22',
    title: 'Kosovo Cyber Challenge',
    result: 'Vendi i parë',
    lead: 'Fitorja në garën kombëtare për siguri kibernetike.',
    art: 'lock',
    photo: { url: 'https://umib.net/wp-content/uploads/2021/06/Foto-fimk.jpg', alt: 'Studentët fitues me çmimet e tyre në ceremoninë e Kosovo Cyber Challenge', position: 'center 40%' },
    summary:
      'Studentë të Informatikës Inxhinierike fituan garën kombëtare për siguri kibernetike. Sipas lajmit, pak ditë më herët kishin fituar edhe një garë “Capture the Flag”.',
    tags: ['Siguria kibernetike', 'Kombëtare'],
    sourceUrl: 'https://umib.net/studentet-e-informatikes-inxhinierike-fitues-te-gares-per-siguri-kibernitike/',
    sourceName: 'umib.net'
  }
];

export const CAMPUSCARE_PROJECT = {
  title: 'Si u ndërtua CampusCare',
  problem:
    'Njoftimet e fakultetit humbin nëpër grupe të mëdha. Shumë studentë kanë turp të pyesin, ose nuk dinë kë të pyesin.',
  idea: 'Një vend ku studenti e gjen informacionin, pyet anonimisht një njeri, dhe gjen ekip për projekte e gara.',
  built: [
    'Kërkesa për ndihmë te mentorët',
    'Ngjarje dhe hackathone, me ekipe dhe kërkesa për t’u bashkuar',
    'SkillMap për të gjetur shokë ekipi sipas aftësive',
    'Ky muze: kujtesa e fakultetit, e hapur për këdo'
  ],
  tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO'],
  team: 'Ekip prej pesë studentësh të FIMK-së, në programin UPSHIFT Mitrovica 2026.',
  repoUrl: 'https://github.com/fh-umib/CampusCare'
};

/** A short history of the faculty, one sentence per year (Genti, #74). Every year and number comes from the two sources. */
export const FACULTY_HISTORY = {
  items: [
    { year: '1961', text: 'Më 10 maj themelohet Shkolla e Lartë Teknike në Mitrovicë, me mbështetjen financiare të “Trepçës”. Në vitin e parë regjistrohen 42 studentë të rregullt dhe 32 me korrespondencë.' },
    { year: '1963', text: 'Në qershor diplomohen studentët e parë.' },
    { year: '1993/94', text: 'Hapen drejtime të reja, ndër to Telekomunikacioni dhe Informatika.' },
    { year: '2005', text: 'Shkolla bëhet Fakulteti i Shkencave Teknike të Aplikuara, pjesë e Universitetit të Prishtinës.' },
    { year: '2013', text: 'Me universitetin e ri “Isa Boletini”, fakulteti merr emrin e sotëm: Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike.' },
    { year: '2026', text: 'Riakreditohet për pesë vite programi “Shkenca Kompjuterike dhe Inxhinieri”. Akreditohet për herë të parë masteri “Cloud and Edge Computing”.' }
  ],
  sources: [
    { label: 'Historiku i FIMK-së, umib.net', url: 'https://umib.net/historikuu/' },
    { label: 'Akreditimi, umib.net, 22.04.2026', url: 'https://umib.net/akreditohen-dy-programe-ne-fakultetin-e-inxhinierise-mekanike-dhe-kompjuterike/' }
  ]
};

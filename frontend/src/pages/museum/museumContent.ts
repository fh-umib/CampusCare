// Content for the museum prototype (M0).
// Rules (Genti/MEGA-PLANI.md, section 7):
// - Every achievement has a public source. We show the source's headline facts in our own short words and link to it.
// - No personal names until the people give consent. The source page may name them; we do not copy names here.
// - Photos: one per achievement, from the same public news article that is its source (Genti, #74).
//   Shown straight from umib.net (not copied into this repo), with "Foto: umib.net" and a link under it.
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
    photo: { url: 'https://umib.net/wp-content/uploads/2026/10/G3-6141-scaled.jpg', alt: 'Ndarja e certifikatave në skenë në Kosovo AI Hackathon' },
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

/**
 * The four student clubs of FIMK. The information came from the leadership of the clubs on 02.01.2027.
 * No names of people: they are shown only after the person agrees.
 *
 * When the new timetable comes, change `meetings` and `TIMETABLE`. When the rooms come, add `room`.
 */

export type ClubMeeting = { day: string; time: string; online?: boolean; room?: string };

export type Club = {
  id: string;
  name: string;
  about: string;
  learn: string[];
  next: string;
  meetings: ClubMeeting[];
};

export const CLUBS_CHECKED_ON = '02.01.2027';

/** Says which semester `meetings` are from. */
export const TIMETABLE = {
  label: 'Orari i semestrit të kaluar',
  note: 'Oraret më poshtë janë të semestrit të kaluar. Orari i ri dhe sallat ende nuk dihen.'
};

export const JOINING = {
  who: 'Klubet janë të hapura për të gjithë studentët. Shumica e anëtarëve vijnë nga Departamenti i Shkencave Kompjuterike dhe Inxhinierisë.',
  how: 'Thirrja për anëtarësim hapet në fillim të çdo viti akademik. Vjen me email, del në fakultet dhe në grupet e studentëve në rrjetet sociale.',
  now: 'Regjistrimet e radhës hapen së shpejti. Data ende nuk dihet.'
};

export const clubs: Club[] = [
  {
    id: 'programim',
    name: 'Klubi i Programimit',
    about: 'Punon në ekipe dhe zhvillon aplikacione të plota: nga ideja, te pamja, serveri dhe baza e të dhënave.',
    learn: ['JavaScript', 'React', 'Node.js', 'C#', 'Git'],
    next: 'Git-in e përdor në projekte ekipore.',
    meetings: [
      { day: 'E martë', time: '18:30–21:00', online: true },
      { day: 'E premte', time: '13:45–16:15' }
    ]
  },
  {
    id: 'cyber-security',
    name: 'Klubi i Cyber Security',
    about: 'Mëson si funksionojnë rrjetet dhe si mbrohen sistemet, përmes ushtrimeve.',
    learn: ['Linux', 'Nmap', 'Wireshark'],
    next: 'Më pas mund të thellohesh në testimin e sigurisë (penetration testing) ose në mbrojtjen e sistemeve (blue team).',
    meetings: [
      { day: 'E hënë', time: '14:15–16:45' },
      { day: 'E martë', time: '14:15–16:45' }
    ]
  },
  {
    id: 'data-science',
    name: 'Klubi i Data Science',
    about: 'Punon me të dhëna reale: i pastron, i analizon, i vizualizon dhe ndërton modele bazike të machine learning.',
    learn: ['Python', 'SQL'],
    next: 'Projektet hyjnë në portfolion tënde.',
    meetings: [
      { day: 'E hënë', time: '14:15–16:45' },
      { day: 'E enjte', time: '15:15–17:30' }
    ]
  },
  {
    id: 'dizajn-grafik',
    name: 'Klubi i Dizajnit Grafik',
    about: 'Mëson bazat e dizajnit dhe krijon logo, identitete vizuale dhe pamje për aplikacione e uebfaqe (UI/UX).',
    learn: ['Figma'],
    next: 'E ndërton portfolion tënde.',
    meetings: [
      { day: 'E martë', time: '14:30–17:00' },
      { day: 'E premte', time: '13:45–16:15' }
    ]
  }
];

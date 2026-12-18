/**
 * Sondazhet (demo). There is no server part for polls yet, so the polls are examples and
 * a vote is kept only on this phone. Nothing is sent anywhere.
 *
 * Small-groups rule (T5): results appear only once at least MIN_VOTES people have voted,
 * so nobody can work out how one person voted.
 */
export const MIN_VOTES = 5;
const VOTES_KEY = 'campuscare_poll_votes_v1';

export type Poll = {
  id: string;
  question: string;
  options: Array<{ id: string; label: string; votes: number }>;
  closesOn: string;
  askedBy: 'mentor' | 'admin';
};

export const SAMPLE_POLLS: Poll[] = [
  {
    id: 'konsultimet',
    question: 'Cila orë të përshtatet më shumë për konsultime para provimeve?',
    options: [
      { id: 'mengjes', label: '08:00 – 10:00', votes: 6 },
      { id: 'dreke', label: '12:00 – 14:00', votes: 11 },
      { id: 'pasdite', label: '16:00 – 18:00', votes: 4 }
    ],
    closesOn: '2027-01-15',
    askedBy: 'mentor'
  },
  {
    id: 'harta',
    question: 'A do ta përdorje një hartë të kampusit në telefon?',
    options: [
      { id: 'po', label: 'Po', votes: 14 },
      { id: 'ndoshta', label: 'Ndoshta', votes: 5 },
      { id: 'jo', label: 'Jo', votes: 2 }
    ],
    closesOn: '2027-01-31',
    askedBy: 'admin'
  },
  {
    id: 'eventi',
    question: 'Çfarë eventi do të doje këtë semestër?',
    options: [
      { id: 'hakaton', label: 'Hakaton', votes: 2 },
      { id: 'cv', label: 'Punëtori për CV', votes: 1 },
      { id: 'alumni', label: 'Takim me ish-studentët', votes: 0 }
    ],
    closesOn: '2027-02-15',
    askedBy: 'mentor'
  }
];

export const pollVotes = {
  read(): Record<string, string> {
    try {
      const value = JSON.parse(localStorage.getItem(VOTES_KEY) ?? '{}') as unknown;
      return value && typeof value === 'object' ? (value as Record<string, string>) : {};
    } catch {
      return {};
    }
  },
  write(votes: Record<string, string>) {
    try {
      localStorage.setItem(VOTES_KEY, JSON.stringify(votes));
    } catch {
      // Private mode: the vote still counts on screen until the page closes.
    }
  }
};

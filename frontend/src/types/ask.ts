export type AskStatus = 'found' | 'choose' | 'unknown' | 'help' | 'document';

export type AskFact = {
  id: string;
  question: string;
  answer: string;
  sourceName: string;
  sourceUrl: string;
  sourceVersion: string;
  validUntil: string;
  checked: boolean;
};

/** Part of a public UMIB document, word for word. `matches` are the points that fit the question. */
export type AskPassage = {
  id: string;
  label: string;
  title: string;
  sourceName: string;
  sourceUrl: string;
  sourceVersion: string;
  validUntil: string;
  checked: boolean;
  text: string[];
  matches: number[];
  notes: string[];
};

export type AskResult = { status: AskStatus; facts: AskFact[]; passages: AskPassage[] };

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

/** Part of a public UMIB document. `matches` are the points that fit the question, none when the AI picked the part. */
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

/** `byAi`: the search had no answer, and the AI picked this one from our confirmed texts. */
export type AskResult = { status: AskStatus; facts: AskFact[]; passages: AskPassage[]; byAi?: true };

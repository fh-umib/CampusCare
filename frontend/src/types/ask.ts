export type AskStatus = 'found' | 'choose' | 'unknown' | 'help';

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

export type AskResult = { status: AskStatus; facts: AskFact[] };

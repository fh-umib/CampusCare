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
  /** A made-up example for the demo, always marked on the page. */
  sample?: boolean;
};

export type AskResult = { status: AskStatus; facts: AskFact[] };

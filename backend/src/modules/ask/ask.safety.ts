import { normalize } from './ask.text.js';

/**
 * Crisis check for "Pyet CampusCare", in Albanian and English.
 *
 * Temporary: task T2 (Tringa) adds a shared `isCrisis`. When it lands, import that one
 * here and delete this list, so the whole app uses the same words.
 *
 * A match never gets a fact. The page shows the help card instead.
 */
const PHRASES = [
  // Albanian, written without ë/ç because the text is normalized first
  // "vetëvrasje", "vetvrasje" (most people write it without ë: Flutura, review of #40),
  // and the spoken "me u vetvra".
  'vetevra',
  'vetvra',
  'vetevrit',
  'vetvrit',
  'vras veten',
  'vras vetveten',
  'me vra veten',
  'me vrare veten',
  'dua te vdes',
  'du me vdek',
  'dua me vdek',
  'nuk dua te jetoj',
  'nuk dua me jetu',
  's dua me jetu',
  'sdua me jetu',
  'me i dhene fund jetes',
  't i jap fund jetes',
  'ti jap fund jetes',
  'jetes sime fund',
  'vetelendim',
  'vetlendim',
  'lendoj veten',
  'lendoj vetveten',
  'me lendu veten',
  'pres veten',
  'me pre veten',
  // English
  'suicide',
  'kill myself',
  'self harm',
  'want to die',
  'end my life'
];

export function isCrisis(text: string) {
  const plain = ` ${normalize(text)} `;
  return PHRASES.some((phrase) => plain.includes(phrase));
}

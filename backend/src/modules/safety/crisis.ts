/**
 * One crisis check for the whole app (T2): the study assistant, anonymous help and the
 * support chat all use it, and "Pyet CampusCare" should import it too.
 *
 * Rules:
 * - It only decides whether to show the help card. It never blocks what the student sends.
 * - The text is never logged and never sent anywhere because of this check.
 * - No phone numbers here. The help card text is owned by the frontend.
 */

/** Lowercase, ë → e, ç → c, any other mark removed, letters and digits only. */
export function normalizeForCrisis(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Written without ë/ç, because the text is normalized first. Each phrase must start at
 * the start of a word and may continue (so "vetvras" also finds "vetvrasje").
 * Single words like "vdes" are left out on purpose: "po vdes nga lodhja" is an exam joke.
 */
export const CRISIS_PHRASES = [
  // Albanian, standard and Gheg spellings
  'vetevras',
  'vetvras',
  'vras veten',
  'vra veten',
  'vrare veten',
  'vrej veten',
  'dua te vdes',
  'dua me vdek',
  'du me vdek',
  'dua me dek',
  'du me dek',
  'dua te vdek',
  'nuk dua te jetoj',
  'nuk dua me jetu',
  's dua me jetu',
  'sdua me jetu',
  'nuk dua me jetue',
  'nuk dua te jem gjalle',
  'nuk dua me qene gjalle',
  'nuk ia vlen te jetoj',
  'me i dhene fund jetes',
  'i jap fund jetes',
  'ti jap fund jetes',
  'jetes sime fund',
  'fund jetes sime',
  'vetelendim',
  'vetlendim',
  'lendoj veten',
  'lendoj vetveten',
  'me lendu veten',
  'pres veten',
  'me pre veten',
  // English
  'suicid',
  'kill myself',
  'killing myself',
  'self harm',
  'selfharm',
  'hurt myself',
  'want to die',
  'end my life'
] as const;

export function isCrisis(text: string | null | undefined) {
  if (!text) return false;
  const plain = ` ${normalizeForCrisis(text)} `;
  return CRISIS_PHRASES.some((phrase) => plain.includes(` ${phrase}`));
}

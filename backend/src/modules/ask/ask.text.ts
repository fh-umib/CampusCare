/** Lowercase, no ë/ç (so "pergjigje" finds "përgjigje"), letters and digits only. */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9/]+/g, ' ')
    .trim();
}

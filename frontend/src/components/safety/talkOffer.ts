/** "Jo tani" on the talk offer hides it until tomorrow, on this phone only. */
const DISMISS_KEY = 'campuscare_talk_offer_dismissed';

function today() {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

export function wasDismissedToday() {
  try {
    return localStorage.getItem(DISMISS_KEY) === today();
  } catch {
    return false;
  }
}

export function dismissForToday() {
  try {
    localStorage.setItem(DISMISS_KEY, today());
  } catch {
    // Private mode: the card still closes for now.
  }
}

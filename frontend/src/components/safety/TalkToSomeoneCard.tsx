import { useState } from 'react';
import { Link } from 'react-router-dom';
import { dismissForToday } from './talkOffer';

/**
 * A6: after a stress check-in of 4 or 5, one quiet offer. It never blocks the page and
 * never copies the private note. "Jo tani" hides it until tomorrow.
 */
export function TalkToSomeoneCard({ onClose }: { onClose: () => void }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  function notNow() {
    dismissForToday();
    setHidden(true);
    onClose();
  }

  return (
    <section
      lang="sq"
      role="status"
      aria-labelledby="talk-offer-title"
      className="rounded-2xl border border-[var(--cc-accent)] bg-[var(--cc-surface)] p-4 text-[var(--cc-text)]"
      style={{ marginTop: '1rem' }}
    >
      <h3 id="talk-offer-title" className="text-base font-bold">
        Do të flasësh me dikë? Mund të mbetesh anonim.
      </h3>
      <p className="mt-1 text-sm text-[var(--cc-muted)]">Një mentor të përgjigjet në bisedë. Shënimi yt nuk kopjohet te kërkesa.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Link
          to="/silent-help?category=academic_stress"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-[var(--cc-accent)] px-5 font-bold text-white"
        >
          Po
        </Link>
        <button
          type="button"
          onClick={notNow}
          className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--cc-border)] px-5 font-bold"
        >
          Jo tani
        </button>
      </div>
    </section>
  );
}

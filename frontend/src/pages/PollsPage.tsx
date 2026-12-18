import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicShell } from '../components/layout/PublicShell';
import { MIN_VOTES, pollVotes, SAMPLE_POLLS, type Poll } from '../services/pollService';

/**
 * Sondazhet dhe zgjedhjet studentore (demo). Open without an account, like Njoftimet.
 * Polls are examples until the server part exists; election information appears only
 * from the official source, and voting never happens in CampusCare.
 */

function formatDay(value: string) {
  const [year, month, day] = value.split('-');
  return `${day}.${month}.${year}`;
}

function PollCard({ poll, chosen, onVote }: { poll: Poll; chosen?: string; onVote: (optionId: string) => void }) {
  const options = poll.options.map((option) => ({ ...option, votes: option.votes + (chosen === option.id ? 1 : 0) }));
  const total = options.reduce((sum, option) => sum + option.votes, 0);
  const showResults = Boolean(chosen) && total >= MIN_VOTES;

  return (
    <article className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-4">
      <h3 className="text-lg font-bold">{poll.question}</h3>
      <p className="mt-1 text-xs text-[var(--cc-muted)]">
        Nga {poll.askedBy === 'admin' ? 'administrata' : 'një mentor'} · mbyllet më {formatDay(poll.closesOn)}
      </p>

      {!chosen ? (
        <fieldset className="mt-3">
          <legend className="sr-only">{poll.question}</legend>
          <div className="grid gap-2">
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => onVote(option.id)}
                className="min-h-[44px] rounded-xl border border-[var(--cc-border)] px-4 text-left font-semibold hover:border-[var(--cc-accent)]"
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--cc-muted)]">Anonim: askush nuk e sheh çfarë zgjodhe.</p>
        </fieldset>
      ) : showResults ? (
        <ul className="mt-3 space-y-2" aria-label="Rezultatet">
          {options.map((option) => {
            const share = Math.round((option.votes / total) * 100);
            return (
              <li key={option.id}>
                <div className="flex justify-between text-sm font-semibold">
                  <span>
                    {option.label}
                    {chosen === option.id ? ' · zgjedhja jote' : ''}
                  </span>
                  <span>{share}%</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-[var(--cc-surface-soft)]">
                  <div className="h-2 rounded-full bg-[var(--cc-accent)]" style={{ width: `${share}%` }} />
                </div>
              </li>
            );
          })}
          <li className="text-xs text-[var(--cc-muted)]">{total} vota</li>
        </ul>
      ) : (
        <p role="status" className="mt-3 rounded-xl bg-[var(--cc-surface-soft)] p-3 text-sm">
          Faleminderit, vota u ruajt. Rezultatet shfaqen kur të kenë votuar të paktën {MIN_VOTES} veta, që askush të mos dallohet.
        </p>
      )}
    </article>
  );
}

const ELECTION_STEPS = ['Shpallja zyrtare', 'Listat e kandidatëve', 'Fushata', 'Dita e votimit', 'Rezultatet'];

export default function PollsPage() {
  const [votes, setVotes] = useState<Record<string, string>>(() => pollVotes.read());

  useEffect(() => {
    document.title = 'Sondazhet · CampusCare';
  }, []);

  function vote(pollId: string, optionId: string) {
    const next = { ...votes, [pollId]: optionId };
    setVotes(next);
    pollVotes.write(next);
  }

  return (
    <PublicShell>
      <h1 className="text-3xl font-extrabold">Sondazhet</h1>
      <p className="mt-2 text-[var(--cc-muted)]">Thuaj mendimin, anonimisht. Mentorët dhe administrata i përdorin për të vendosur më mirë.</p>

      <p className="mt-4 rounded-xl border border-dashed border-[var(--cc-border)] p-3 text-sm">
        <strong>Shembull.</strong> Këto sondazhe janë për demo. Vota ruhet vetëm në këtë telefon.
      </p>

      <section aria-labelledby="polls-title" className="mt-4 space-y-3">
        <h2 id="polls-title" className="sr-only">
          Sondazhet e hapura
        </h2>
        {SAMPLE_POLLS.map((poll) => (
          <PollCard key={poll.id} poll={poll} chosen={votes[poll.id]} onVote={(optionId) => vote(poll.id, optionId)} />
        ))}
      </section>

      <section aria-labelledby="elections-title" className="mt-10 rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
        <h2 id="elections-title" className="text-2xl font-extrabold">
          Zgjedhjet studentore
        </h2>
        <p className="mt-2">
          Datat zyrtare <strong>nuk janë shpallur ende</strong> në burimet tona, prandaj nuk po i hamendësojmë. Sapo të shpallen nga UMIB-i, i
          shfaqim këtu me burim, dhe njoftimi del te{' '}
          <Link to="/njoftimet" className="font-bold text-[var(--cc-accent)] underline">
            Njoftimet
          </Link>
          .
        </p>
        <ol className="mt-4 grid gap-2 sm:grid-cols-5">
          {ELECTION_STEPS.map((step, index) => (
            <li key={step} className="rounded-xl border border-[var(--cc-border)] p-3 text-sm">
              <span className="block text-xs font-bold text-[var(--cc-muted)]">Hapi {index + 1}</span>
              <span className="font-semibold">{step}</span>
              <span className="mt-1 block text-xs text-[var(--cc-muted)]">Pritet</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-[var(--cc-muted)]">
          Votimi <strong>nuk bëhet në CampusCare</strong>. Votohet sipas rregullave dhe vendit që shpall UMIB-i.
        </p>
      </section>
    </PublicShell>
  );
}

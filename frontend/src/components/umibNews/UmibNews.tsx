import { useCallback, useEffect, useState } from 'react';
import { FACULTIES, myFaculty, umibNewsService, type UmibNewsItem, type UmibNewsList } from '../../services/umibNewsService';

/** Official news of the university: title, short summary and the link. The full text is read at umib.net. */

const FIRST = 3;
const TIME_ZONE = 'Europe/Belgrade';

function formatDate(value: string, withTime = false) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: TIME_ZONE, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date(value))
      .map((part) => [part.type, part.value])
  );
  const date = `${parts.day}.${parts.month}.${parts.year}`;
  return withTime ? `${date}, ${parts.hour}:${parts.minute}` : date;
}

const sourceOf = (item: UmibNewsItem) => (item.faculties.length && item.faculties.length < FACULTIES.length ? item.faculties.join(', ') : 'Universiteti');

export function UmibNews({ matches, searching }: { matches: (text: string) => boolean; searching: boolean }) {
  const [list, setList] = useState<UmibNewsList | null>(null);
  const [failed, setFailed] = useState(false);
  const [faculty, setFaculty] = useState(() => myFaculty.read());
  const [all, setAll] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    try {
      setList(await umibNewsService.list());
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function choose(next: string) {
    setFaculty(next);
    myFaculty.write(next);
  }

  // News without a faculty is for the whole university, so it stays for everyone.
  const found = (list?.items ?? []).filter((item) => (
    (!faculty || !item.faculties.length || item.faculties.includes(faculty)) && matches(`${item.title} ${item.summary} ${item.faculties.join(' ')}`)
  ));
  const shown = all || searching ? found : found.slice(0, FIRST);

  return (
    <section aria-labelledby="umib-news-title" className="mt-6">
      <h2 id="umib-news-title" className="text-xl font-extrabold">Nga umib.net</h2>

      {failed ? (
        <div role="alert" className="mt-3 rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-4">
          <p>Njoftimet e universitetit nuk u hapën. Provo përsëri pas pak, ose shikoji te <a href="https://umib.net/" target="_blank" rel="noopener noreferrer" className="font-bold underline">umib.net</a>.</p>
          <button type="button" className="mt-2 inline-flex min-h-[44px] items-center font-bold text-[var(--cc-accent)] underline" onClick={() => void load()}>
            Provo përsëri
          </button>
        </div>
      ) : !list ? (
        <p role="status" className="mt-3 text-sm text-[var(--cc-muted)]">Po hapen njoftimet e universitetit…</p>
      ) : (
        <>
          <label htmlFor="umib-news-faculty" className="mt-3 block text-sm font-bold">Fakulteti</label>
          <select id="umib-news-faculty" className="input mt-2 min-h-[48px] w-full text-base" value={faculty} onChange={(event) => choose(event.target.value)}>
            <option value="">Të gjitha fakultetet</option>
            {FACULTIES.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>

          {list.stale ? (
            <p role="status" className="mt-3 rounded-xl border border-[var(--cc-border)] p-3 text-sm">
              Njoftimet e reja nuk u morën dot. Këto janë të fundit, të marra më {formatDate(list.fetchedAt, true)}.
            </p>
          ) : null}

          {shown.length ? (
            <ul className="mt-3 space-y-3">
              {shown.map((item) => (
                <li key={item.id} className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-4">
                  <p className="text-sm font-semibold text-[var(--cc-muted)]">{sourceOf(item)} · {formatDate(item.publishedAt)}</p>
                  <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
                  {item.summary ? <p className="mt-2 text-sm">{item.summary}</p> : null}
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[44px] items-center text-sm font-bold text-[var(--cc-accent)] underline">
                    Lexoje te umib.net<span className="sr-only">: {item.title} (hapet në dritare të re)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-4">
              {searching ? 'Asnjë njoftim i universitetit për këtë kërkim.' : 'Ky fakultet nuk ka njoftime mes të fundit te umib.net.'}
            </p>
          )}

          {!searching && found.length > FIRST ? (
            <button type="button" aria-expanded={all} className="mt-2 inline-flex min-h-[44px] items-center font-bold text-[var(--cc-accent)] underline" onClick={() => setAll(!all)}>
              {all ? 'Shfaq më pak' : `Shfaq edhe ${found.length - FIRST}`}
            </button>
          ) : null}
        </>
      )}
    </section>
  );
}

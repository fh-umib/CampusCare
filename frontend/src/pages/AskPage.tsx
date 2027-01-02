import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PublicShell } from '../components/layout/PublicShell';
import { HelpCard } from '../components/safety/HelpCard';
import { ASK_MAX_LENGTH, askService } from '../services/askService';
import type { AskFact, AskPassage, AskResult } from '../types/ask';

/**
 * "Pyet CampusCare" (A4). The answer always comes from a checked fact, with its source.
 * When we do not know, we say so and point to a person. The AI, when it is on, only picks one of
 * these texts. It never writes one, and the page says that it was used.
 */

const EXAMPLES = ['Kur paraqiten provimet e janarit?', 'Kur fillon semestri veror?', 'Ku aplikoj për bursë?', 'Sa mesatare më duhet për bursë?'];

function formatDate(value: string) {
  const [year, month, day] = value.split('-');
  return `${day}.${month}.${year}`;
}

function UncheckedNote() {
  return (
    <p className="mt-3 inline-block rounded-lg border border-[var(--cc-warning-border,#e6c46b)] bg-[var(--cc-warning-bg,#fff7e0)] px-2 py-1 text-xs font-bold text-[var(--cc-warning-text,#7a5600)]">
      Ende pa kontrollin e dytë. Vetëm për provë.
    </p>
  );
}

function AiNote() {
  return (
    <p className="rounded-xl border border-[var(--cc-border)] px-3 py-2 text-sm font-semibold">
      AI-ja e zgjodhi këtë përgjigje nga tekstet tona të kontrolluara. Tekstin nuk e ka shkruar ajo. Shiko a i përgjigjet pyetjes sate.
    </p>
  );
}

function Answer({ fact }: { fact: AskFact }) {
  return (
    <article className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
      <p className="text-sm font-semibold text-[var(--cc-muted)]">{fact.question}</p>
      <p className="mt-2 text-xl font-bold leading-snug">{fact.answer}</p>
      <p className="mt-4 text-sm text-[var(--cc-muted)]">
        Burimi:{' '}
        <a className="font-semibold text-[var(--cc-accent)] underline" href={fact.sourceUrl} target="_blank" rel="noreferrer">
          {fact.sourceName}
        </a>
        , {fact.sourceVersion}. Vlen deri më {formatDate(fact.validUntil)}.
      </p>
      {!fact.checked ? <UncheckedNote /> : null}
    </article>
  );
}

/**
 * A part of a document, with the points that fit the question marked. The other
 * points are behind a button, unless the last marked one only opens a list ("... këto dokumente:").
 */
function Passage({ passage }: { passage: AskPassage }) {
  const [expanded, setExpanded] = useState(false);
  const { text, matches } = passage;
  const opensList = text[matches[matches.length - 1]]?.trim().endsWith(':') ?? true;
  const canShorten = !opensList && text.length - matches.length >= 3;
  const showAll = expanded || !canShorten;
  return (
    <article className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
      <p className="text-sm font-semibold text-[var(--cc-muted)]">{passage.sourceName}</p>
      <h3 className="mt-1 text-lg font-bold leading-snug">
        {passage.label}: {passage.title}
      </h3>
      {passage.notes.map((note) => (
        <p key={note} className="mt-3 rounded-xl border border-[var(--cc-border)] px-3 py-2 text-base font-semibold">
          {note}
        </p>
      ))}
      <div className="mt-3 space-y-2 text-base leading-relaxed">
        {text.map((line, index) =>
          matches.includes(index) ? (
            <p key={line} className="border-l-4 border-[var(--cc-accent)] pl-3 font-bold">
              {line}
            </p>
          ) : showAll ? (
            <p key={line} className={matches.length ? 'pl-4 text-[var(--cc-muted)]' : undefined}>
              {line}
            </p>
          ) : null
        )}
      </div>
      {canShorten ? (
        <button
          type="button"
          aria-expanded={expanded}
          className="mt-2 min-h-[44px] text-sm font-bold text-[var(--cc-accent)] underline"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Shfaq vetëm pikat e shënuara' : 'Shfaq krejt pjesën'}
        </button>
      ) : null}
      <p className="mt-4 text-sm text-[var(--cc-muted)]">
        Burimi:{' '}
        <a className="font-semibold text-[var(--cc-accent)] underline" href={passage.sourceUrl} target="_blank" rel="noreferrer">
          {passage.sourceName}
        </a>
        , {passage.sourceVersion}.
      </p>
      {!passage.checked ? <UncheckedNote /> : null}
    </article>
  );
}

export default function AskPage() {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState<AskResult | null>(null);
  const [chosen, setChosen] = useState<AskFact | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const resultRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.title = 'Pyet CampusCare';
  }, []);

  async function ask(text: string) {
    const trimmed = text.trim();
    if (!trimmed) {
      setError('Shkruaj një pyetje.');
      return;
    }
    setLoading(true);
    setError('');
    setResult(null);
    setChosen(null);
    try {
      setResult(await askService.ask(trimmed));
    } catch {
      setError('Nuk u lidhëm me CampusCare. Kontrollo internetin dhe provo përsëri.');
    } finally {
      setLoading(false);
      window.setTimeout(() => resultRef.current?.focus(), 0);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void ask(question);
  }

  function pickExample(example: string) {
    setQuestion(example);
    void ask(example);
  }

  return (
    <PublicShell>
      <h1 className="text-3xl font-extrabold">Pyet CampusCare</h1>
      <p className="mt-2 text-base text-[var(--cc-muted)]">
        Përgjigje nga kalendari zyrtar, dokumentet e UMIB-së dhe udhëzuesit tanë, gjithmonë me burim. Kur nuk e dimë, e themi.
      </p>

      <form onSubmit={submit} className="mt-5">
        <label htmlFor="ask-question" className="block text-sm font-bold">
          Pyetja jote
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="ask-question"
            className="input min-h-[48px] flex-1 text-base"
            value={question}
            maxLength={ASK_MAX_LENGTH}
            autoComplete="off"
            placeholder="p.sh. Kur paraqiten provimet e janarit?"
            onChange={(event) => setQuestion(event.target.value)}
            aria-describedby="ask-privacy"
          />
          <button className="btn-primary min-h-[48px] px-6 text-base" type="submit" disabled={loading}>
            {loading ? 'Po kërkoj…' : 'Pyet'}
          </button>
        </div>
        <p id="ask-privacy" className="mt-2 text-sm font-semibold">
          Mos shkruaj të dhëna personale. Pyetja nuk ruhet.
        </p>
      </form>

      <div className="mt-4">
        <p className="text-sm text-[var(--cc-muted)]">Provo:</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => pickExample(example)}
              className="min-h-[44px] rounded-full border border-[var(--cc-border)] bg-[var(--cc-surface)] px-4 text-sm font-semibold hover:border-[var(--cc-accent)]"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      <div ref={resultRef} tabIndex={-1} aria-live="polite" className="mt-6 space-y-4 outline-none">
        {error ? (
          <div role="alert" className="alert-error">
            {error}
          </div>
        ) : null}

        {result?.byAi ? <AiNote /> : null}

        {result?.status === 'found' ? <Answer fact={result.facts[0]} /> : null}

        {result?.status === 'choose' ? (
          chosen ? (
            <>
              <Answer fact={chosen} />
              <button type="button" className="text-sm font-bold text-[var(--cc-accent)] underline" onClick={() => setChosen(null)}>
                Zgjidh tjetër
              </button>
            </>
          ) : (
            <section className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
              <h2 className="text-lg font-bold">Cilën ke parasysh?</h2>
              <p className="mt-1 text-sm text-[var(--cc-muted)]">Disa përgjigje i përshtaten pyetjes. Nuk hamendësojmë: zgjidh vetë.</p>
              <ul className="mt-3 space-y-2">
                {result.facts.map((fact) => (
                  <li key={fact.id}>
                    <button
                      type="button"
                      onClick={() => setChosen(fact)}
                      className="min-h-[44px] w-full rounded-xl border border-[var(--cc-border)] px-4 py-2 text-left font-semibold hover:border-[var(--cc-accent)]"
                    >
                      {fact.question}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        ) : null}

        {result?.status === 'document' ? (
          <>
            <div>
              <h2 className="text-lg font-bold">Kjo shkruan në dokumentet e UMIB-së</h2>
              <p className="mt-1 text-sm text-[var(--cc-muted)]">
                {result.passages.some((passage) => passage.matches.length) ? 'Pjesa që i përshtatet pyetjes është e shënuar. ' : ''}
                Gabimet e shkrimit janë ndrequr. Dokumenti origjinal hapet te “Burimi”.
              </p>
            </div>
            {result.passages.map((passage) => (
              <Passage key={passage.id} passage={passage} />
            ))}
          </>
        ) : null}

        {result?.status === 'unknown' ? (
          <section className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
            <h2 className="text-xl font-bold">Nuk e di.</h2>
            <p className="mt-1 text-base text-[var(--cc-muted)]">
              Nuk kemi përgjigje të kontrolluar për këtë pyetje, prandaj nuk po hamendësojmë.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/njoftimet" className="btn-secondary inline-flex min-h-[48px] items-center px-5">
                Shiko njoftimet
              </Link>
              <Link to="/silent-help" className="btn-primary inline-flex min-h-[48px] items-center px-5">
                Pyet anonimisht
              </Link>
            </div>
          </section>
        ) : null}

        {result?.status === 'help' ? <HelpCard emphasized /> : null}
      </div>

      {result?.status !== 'help' ? (
        <div className="mt-10">
          <HelpCard />
        </div>
      ) : null}
    </PublicShell>
  );
}

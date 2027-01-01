import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PublicShell } from '../components/layout/PublicShell';
import { UmibNews } from '../components/umibNews/UmibNews';
import { useAuth } from '../context/AuthContext';
import { announcementService, myCourses } from '../services/announcementService';
import type { Announcement, AnnouncementDetails, AnnouncementList, AnnouncementStatus } from '../types/announcement';

/**
 * Njoftimet (A3). Open without an account, so a link shared in Viber always works.
 * Search comes first and works with or without ë/ç.
 */

const STATUS: Record<AnnouncementStatus, { label: string; className: string }> = {
  // Light badges with dark text read well on both the light and the dark theme.
  active: { label: 'Aktiv', className: 'border-emerald-700 bg-emerald-50 text-emerald-900' },
  changed: { label: 'NDRYSHOI', className: 'border-amber-700 bg-amber-100 text-amber-950' },
  cancelled: { label: 'U anulua', className: 'border-red-700 bg-red-50 text-red-900' },
  expired: { label: 'Skadoi', className: 'border-slate-500 bg-slate-100 text-slate-800' }
};

function plain(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function describe(details: AnnouncementDetails) {
  return [details.when, details.room].filter(Boolean).join(', ');
}

function formatDateTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const pad = (number: number) => String(number).padStart(2, '0');
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}, ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function StatusBadge({ status }: { status: AnnouncementStatus }) {
  const { label, className } = STATUS[status];
  return <span className={`inline-block rounded-lg border px-2 py-0.5 text-xs font-extrabold ${className}`}>{label}</span>;
}

function ShareButton({ id }: { id: string }) {
  const [message, setMessage] = useState('');
  const link = `${window.location.origin}/njoftimet/${encodeURIComponent(id)}`;

  async function share() {
    try {
      await navigator.clipboard.writeText(link);
      setMessage('Linku u kopjua. Ngjite në Viber.');
    } catch {
      setMessage(`Kopjoje vetë këtë link: ${link}`);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={share}
        className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--cc-border)] px-4 text-sm font-bold hover:border-[var(--cc-accent)]"
      >
        Ndaje në Viber
      </button>
      <p role="status" className="mt-1 break-all text-sm text-[var(--cc-muted)]">
        {message}
      </p>
    </div>
  );
}

function AnnouncementCard({
  item,
  mine,
  onToggleMine,
  full = false
}: {
  item: Announcement;
  mine: boolean;
  onToggleMine: (course: string) => void;
  full?: boolean;
}) {
  const muted = item.status === 'cancelled' || item.status === 'expired';
  return (
    <article className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-4">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={item.status} />
        <span className="text-sm font-semibold text-[var(--cc-muted)]">{item.course}</span>
      </div>
      {full ? (
        <h1 className="mt-2 text-2xl font-extrabold">{item.title}</h1>
      ) : (
        <h2 className="mt-2 text-lg font-bold">
          <Link to={`/njoftimet/${encodeURIComponent(item.id)}`} className="underline-offset-2 hover:underline">
            {item.title}
          </Link>
        </h2>
      )}

      {item.status === 'changed' && item.previous ? (
        <p className="mt-2 text-base font-semibold">
          <span className="sr-only">Më parë: </span>
          <del className="text-[var(--cc-muted)]">{describe(item.previous)}</del>
          <span aria-hidden="true"> → </span>
          <span className="sr-only">. Tani: </span>
          <ins className="font-extrabold no-underline">{describe(item.details)}</ins>
        </p>
      ) : describe(item.details) ? (
        <p className={`mt-2 text-base font-semibold ${muted ? 'text-[var(--cc-muted)] line-through' : ''}`}>{describe(item.details)}</p>
      ) : null}

      <p className="mt-2 text-sm">{item.body}</p>
      <p className="mt-2 text-xs text-[var(--cc-muted)]">
        Nga {item.authorRole === 'admin' ? 'administrata' : 'një mentor'} · {formatDateTime(item.updatedAt ?? item.publishedAt)}
      </p>

      <div className="mt-3 flex flex-wrap items-start gap-2">
        <button
          type="button"
          aria-pressed={mine}
          onClick={() => onToggleMine(item.course)}
          className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--cc-border)] px-4 text-sm font-bold hover:border-[var(--cc-accent)]"
        >
          {mine ? '★ Te lëndët e mia' : '☆ Shto te lëndët e mia'}
        </button>
        {full ? <ShareButton id={item.id} /> : null}
      </div>
    </article>
  );
}

export default function AnnouncementsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [list, setList] = useState<AnnouncementList | null>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [onlyMine, setOnlyMine] = useState(false);
  const [courses, setCourses] = useState<string[]>(() => myCourses.read());

  const load = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      setList(await announcementService.list());
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    document.title = 'Njoftimet · CampusCare';
  }, []);

  function toggleMine(course: string) {
    const next = courses.includes(course) ? courses.filter((item) => item !== course) : [...courses, course];
    setCourses(next);
    myCourses.write(next);
  }

  const matches = useCallback((text: string) => {
    const searched = plain(text);
    return plain(query).split(/\s+/).filter(Boolean).every((word) => searched.includes(word));
  }, [query]);

  const visible = useMemo(() => (list?.items ?? []).filter((item) => (
    (!onlyMine || courses.includes(item.course)) && matches(`${item.title} ${item.course} ${item.body} ${describe(item.details)}`)
  )), [list, matches, onlyMine, courses]);

  const notices = (
    <>
      {list?.source === 'sample' ? (
        <p className="rounded-xl border border-dashed border-[var(--cc-border)] p-3 text-sm">
          <strong>Shembull.</strong> Këto njoftime janë shembuj për provë, jo njoftime të vërteta.
        </p>
      ) : null}
      {list?.source === 'saved' ? (
        <p role="status" className="rounded-xl border border-[var(--cc-border)] p-3 text-sm">
          Je pa internet. Po shfaqim njoftimet e ruajtura në këtë telefon
          {list.savedAt ? ` më ${formatDateTime(list.savedAt)}` : ''}. Mund të ketë ndryshime.{' '}
          <button type="button" className="font-bold underline" onClick={() => void load()}>
            Provo përsëri
          </button>
        </p>
      ) : null}
    </>
  );

  if (id && loading && !list) {
    return (
      <PublicShell>
        <p role="status">Po hapen njoftimet…</p>
      </PublicShell>
    );
  }

  const problem = (title: ReactNode) => (
    <div role="alert" className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
      {title}
      <p className="mt-1">Duket se je pa internet. Kontrollo lidhjen dhe provo përsëri.</p>
      <button type="button" className="btn-primary mt-4 min-h-[48px] px-5" onClick={() => void load()}>
        Provo përsëri
      </button>
    </div>
  );

  if (id && failed && !list) {
    return <PublicShell>{problem(<h1 className="text-xl font-bold">Njoftimet nuk u hapën</h1>)}</PublicShell>;
  }

  if (id) {
    const item = list?.items.find((announcement) => announcement.id === id);
    return (
      <PublicShell>
        <Link to="/njoftimet" className="inline-flex min-h-[44px] items-center text-sm font-bold text-[var(--cc-accent)] underline">
          ← Të gjitha njoftimet
        </Link>
        <div className="mt-2 space-y-3">
          {notices}
          {item ? (
            <AnnouncementCard item={item} mine={courses.includes(item.course)} onToggleMine={toggleMine} full />
          ) : (
            <div className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
              <h1 className="text-xl font-bold">Ky njoftim nuk u gjet</h1>
              <p className="mt-1">Mund të jetë fshirë. Shiko të gjitha njoftimet.</p>
            </div>
          )}
        </div>
      </PublicShell>
    );
  }

  const canPost = user?.role === 'mentor' || user?.role === 'admin';

  return (
    <PublicShell>
      <h1 className="text-3xl font-extrabold">Njoftimet</h1>

      <div className="mt-4">
        <label htmlFor="announcement-search" className="block text-sm font-bold">
          Kërko lëndën, sallën ose fjalën
        </label>
        <input
          id="announcement-search"
          type="search"
          className="input mt-2 min-h-[48px] w-full text-base"
          placeholder="p.sh. bazat e të dhënave, S201"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <label className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold">
          <input type="checkbox" className="h-5 w-5" checked={onlyMine} onChange={(event) => setOnlyMine(event.target.checked)} />
          Vetëm lëndët e mia {courses.length ? `(${courses.length})` : ''}
        </label>
      </div>

      {onlyMine ? null : <UmibNews matches={matches} searching={Boolean(query.trim())} />}

      <h2 className="mt-8 text-xl font-extrabold">Nga lëndët</h2>
      <div className="mt-3 space-y-3">
        {notices}

        {canPost ? (
          <p className="rounded-xl border border-[var(--cc-border)] bg-[var(--cc-surface-soft)] p-3 text-sm">
            Postimi i njoftimeve hapet sapo të jetë gati pjesa e serverit (T4). Vetëm mentorët e aprovuar dhe administrata do të mund të postojnë.
          </p>
        ) : null}

        {/* The two parts load on their own: when one fails, the other still opens. */}
        {!list ? (failed ? problem(<h3 className="text-lg font-bold">Njoftimet e lëndëve nuk u hapën</h3>) : <p role="status">Po hapen njoftimet…</p>) : null}

        {list ? <p className="sr-only" role="status">{visible.length} njoftime</p> : null}

        {visible.map((item) => (
          <AnnouncementCard key={item.id} item={item} mine={courses.includes(item.course)} onToggleMine={toggleMine} />
        ))}

        {list && !visible.length ? (
          <div className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
            {onlyMine && !courses.length ? (
              <p>
                Nuk ke shtuar ende lëndë. Hiq zgjedhjen “Vetëm lëndët e mia” dhe shtyp “Shto te lëndët e mia” te një njoftim.
              </p>
            ) : query ? (
              <>
                <p>Asnjë njoftim për “{query}”.</p>
                <button type="button" className="mt-2 font-bold text-[var(--cc-accent)] underline" onClick={() => setQuery('')}>
                  Pastro kërkimin
                </button>
              </>
            ) : (
              <p>Nuk ka njoftime tani. Kontrollo sërish më vonë, ose pyet te Pyet CampusCare.</p>
            )}
          </div>
        ) : null}
      </div>
    </PublicShell>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { PublicShell } from '../components/layout/PublicShell';
import { fetchProfessors, PROFESSORS_SOURCE_URL, type Professor } from '../content/professors';

export default function ProfessorsPage() {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Professor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchProfessors()
      .then(setItems)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((p) => p.name.toLowerCase().includes(q) || p.title.toLowerCase().includes(q));
  }, [items, query]);

  return (
    <PublicShell>
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Profesorët dhe konsultimet</h1>
      <p className="text-sm text-[var(--cc-muted)] mb-6">Gjej zyrën, orarin e konsultimeve dhe linkun zyrtar.</p>
      <input
        type="search"
        aria-label="Kërko profesorin"
        className="w-full rounded-lg border border-[var(--cc-border)] bg-transparent px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--cc-accent)] mb-6"
        placeholder="Kërko profesorin..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {loading ? (
        <p className="text-sm text-[var(--cc-muted)]">Duke ngarkuar...</p>
      ) : error ? (
        <p className="text-sm text-[var(--cc-muted)]">
          Lista nuk u ngarkua. Shiko linkun zyrtar:{' '}
          <a className="text-[var(--cc-accent)] hover:underline" href={PROFESSORS_SOURCE_URL} target="_blank" rel="noreferrer">{PROFESSORS_SOURCE_URL}</a>
        </p>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--cc-border)] p-5 text-sm">
          <p className="font-medium text-[var(--cc-text)]">Nuk u gjet asnjë profesor.</p>
          <p className="mt-2 text-[var(--cc-muted)]">
            Shiko listën zyrtare: <a className="text-[var(--cc-accent)] hover:underline" href={PROFESSORS_SOURCE_URL} target="_blank" rel="noreferrer">{PROFESSORS_SOURCE_URL}</a>
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {filtered.map((p) => (
            <li key={p.id} className="rounded-xl border border-[var(--cc-border)] bg-transparent p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-[var(--cc-text)]">{p.name}</div>
                  <div className="text-sm text-[var(--cc-muted)]">{p.title}</div>
                </div>
                {p.isSample && <span className="text-xs font-medium text-amber-700 bg-amber-50 rounded-full px-2 py-0.5">Shembull</span>}
              </div>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-[var(--cc-muted)]">Zyra</dt>
                  <dd className="font-medium text-[var(--cc-text)]">{p.officeCode ?? 'Nuk dihet'}</dd>
                </div>
                <div>
                  <dt className="text-[var(--cc-muted)]">Konsultimet</dt>
                  <dd className="font-medium text-[var(--cc-text)]">{p.consultationHours ?? 'Nuk dihet'}</dd>
                </div>
              </dl>
              <div className="mt-4 text-xs text-[var(--cc-muted)]">
                {p.isSample ? (
                  'Burimi: shembull, ende pa burim'
                ) : (
                  <>
                    Burimi: <a className="text-[var(--cc-accent)] hover:underline" href={p.sourceUrl ?? PROFESSORS_SOURCE_URL} target="_blank" rel="noreferrer">{p.sourceUrl ?? PROFESSORS_SOURCE_URL}</a>
                    {p.checkedAt ? ` · Kontrolluar: ${p.checkedAt}` : ''}
                  </>
                )}
              </div>
              {!p.isSample && (!p.officeCode || !p.consultationHours) && (
                <div className="mt-2 text-xs text-[var(--cc-muted)]">
                  Për të dhënat e munguara, shiko linkun zyrtar: <a className="text-[var(--cc-accent)] hover:underline" href={PROFESSORS_SOURCE_URL} target="_blank" rel="noreferrer">{PROFESSORS_SOURCE_URL}</a>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </PublicShell>
  );
}

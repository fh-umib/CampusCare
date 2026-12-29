import { useMemo, useState } from 'react';
import { professors, PROFESSORS_SOURCE_URL } from '../content/professors';

export default function ProfessorsPage() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return professors;
    return professors.filter((p) => p.name.toLowerCase().includes(q) || p.title.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-semibold tracking-tight mb-2">Profesorët dhe konsultimet</h1>
      <p className="text-sm text-gray-500 mb-6">Gjej zyrën, orarin e konsultimeve dhe linkun zyrtar.</p>
      <input
        className="w-full rounded-lg border border-[var(--cc-border)] bg-transparent px-4 py-2.5 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--cc-accent)] mb-6"        placeholder="Kërko profesorin..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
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
              Burimi: <a className="text-[var(--cc-accent)] hover:underline" href={p.sourceUrl} target="_blank" rel="noreferrer">{p.sourceUrl}</a> · Kontrolluar: {p.checkedAt}
            </div>
            {(!p.officeCode || !p.consultationHours) && (
              <div className="mt-2 text-xs text-[var(--cc-muted)]">
                Për të dhënat e munguara, shiko linkun zyrtar: <a className="text-[var(--cc-accent)] hover:underline" href={PROFESSORS_SOURCE_URL} target="_blank" rel="noreferrer">{PROFESSORS_SOURCE_URL}</a>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useState } from 'react';
import { ACHIEVEMENTS, FACULTY_HISTORY, REMOVAL_REQUEST, type MuseumAchievement } from './museumContent';

/**
 * The wall of achievements as a walk through the years (#67): 2021 → 2025 → 2026.
 * Each exhibit: a photo from the source article, the title and one sentence. The full text opens
 * on click. Source and "Hiqe këtë" stay on every exhibit, smaller.
 *
 * Photos load straight from the source site (#74). If one cannot load, our simple drawing shows instead,
 * so the wall never has an empty frame.
 */

const ART_LABEL: Record<MuseumAchievement['art'], string> = {
  shield: 'Vizatim: një mburojë me zemër, për sigurinë e grave dhe vajzave',
  water: 'Vizatim: një pikë uji mbi vija të dhënash',
  ai: 'Vizatim: një çip me lidhje, për inteligjencën artificiale',
  health: 'Vizatim: një robot i vogël me zemër, asistent për shëndetin',
  lock: 'Vizatim: një dry mbi një rrjet, për sigurinë kibernetike'
};

function ExhibitArt({ art }: { art: MuseumAchievement['art'] }) {
  return (
    <svg className="mz-exhibit-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label={ART_LABEL[art]}>
      <rect width="320" height="180" rx="0" className="mz-art-bg" />
      <circle cx="250" cy="40" r="70" className="mz-art-soft" />
      <circle cx="60" cy="160" r="50" className="mz-art-soft" />
      {art === 'shield' ? (
        <g className="mz-art-ink">
          <path d="M160 34 210 52v34c0 30-21 50-50 62-29-12-50-32-50-62V52l50-18Z" />
          <path d="M160 108s-22-13-22-28a11 11 0 0 1 22-4 11 11 0 0 1 22 4c0 15-22 28-22 28Z" className="mz-art-fill" />
        </g>
      ) : null}
      {art === 'water' ? (
        <g className="mz-art-ink">
          <path d="M160 30s38 44 38 72a38 38 0 0 1-76 0c0-28 38-72 38-72Z" />
          <path d="M60 150h40l20-22 24 12 26-30 26 18 24-14h40" className="mz-art-line" />
        </g>
      ) : null}
      {art === 'ai' ? (
        <g className="mz-art-ink">
          <rect x="120" y="50" width="80" height="80" rx="12" />
          <rect x="140" y="70" width="40" height="40" rx="6" className="mz-art-fill" />
          <path d="M140 50V34M160 50V34M180 50V34M140 146v-16M160 146v-16M180 146v-16M120 70h-16M120 90h-16M120 110h-16M216 70h-16M216 90h-16M216 110h-16" className="mz-art-line" />
        </g>
      ) : null}
      {art === 'health' ? (
        <g className="mz-art-ink">
          <rect x="125" y="44" width="70" height="56" rx="14" />
          <circle cx="146" cy="70" r="6" className="mz-art-fill" />
          <circle cx="174" cy="70" r="6" className="mz-art-fill" />
          <path d="M160 44V30M135 100h50v38h-50z" />
          <path d="M160 128s-12-7-12-15a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15Z" className="mz-art-fill" />
        </g>
      ) : null}
      {art === 'lock' ? (
        <g className="mz-art-ink">
          <path d="M70 150 110 120 150 140 200 100 250 122" className="mz-art-line" />
          <rect x="130" y="78" width="60" height="48" rx="8" />
          <path d="M142 78V64a18 18 0 0 1 36 0v14" />
          <circle cx="160" cy="100" r="6" className="mz-art-fill" />
        </g>
      ) : null}
    </svg>
  );
}

function formatDate(iso: string) {
  const [year, month, day] = iso.split('-');
  return `${day}.${month}.${year}`;
}

function ExhibitPhoto({ item }: { item: MuseumAchievement }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <ExhibitArt art={item.art} />;
  return (
    <figure className="mz-exhibit-photo">
      <img
        src={item.photo.url}
        alt={item.photo.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        style={item.photo.position ? { objectPosition: item.photo.position } : undefined}
        onError={() => setFailed(true)}
      />
      <figcaption>
        <a href={item.sourceUrl} target="_blank" rel="noreferrer">
          Foto: {item.sourceName}
          <span className="mz-visually-hidden"> (hapet në dritare të re)</span>
        </a>
      </figcaption>
    </figure>
  );
}

function Exhibit({ item }: { item: MuseumAchievement }) {
  return (
    <li className="mz-exhibit">
      <ExhibitPhoto item={item} />
      <div className="mz-exhibit-body">
        <h4>{item.title}</h4>
        <p className="mz-result">{item.result}</p>
        <p className="mz-exhibit-lead">{item.lead}</p>
        <details className="mz-exhibit-more">
          <summary>
            Lexo më shumë<span className="mz-visually-hidden">: {item.title}</span>
          </summary>
          <p>{item.summary}</p>
          <ul className="mz-tags" aria-label="Fusha">
            {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </details>
        <p className="mz-exhibit-meta">
          <a href={item.sourceUrl} target="_blank" rel="noreferrer">
            Burimi: {item.sourceName}, {formatDate(item.sourceDate)}
            <span className="mz-visually-hidden"> (hapet në dritare të re)</span>
          </a>
          <span aria-hidden="true"> · </span>
          <a href={REMOVAL_REQUEST.url(item.title)} target="_blank" rel="noreferrer">
            Hiqe këtë
            <span className="mz-visually-hidden">: {item.title}. Hapet {REMOVAL_REQUEST.contactLabel}, në dritare të re</span>
          </a>
        </p>
      </div>
    </li>
  );
}

export function AchievementTimeline() {
  const years = [...new Set(ACHIEVEMENTS.map((item) => item.year))].sort((a, b) => a - b);
  return (
    <section className="mz-block" aria-labelledby="mz-wall-title">
      <h2 id="mz-wall-title">Muri i arritjeve</h2>
      <p className="mz-muted">Një udhëtim nëpër vite, nga fitorja e parë deri sot. Çdo arritje ka burimin e vet.</p>
      <ol className="mz-timeline">
        {years.map((year) => (
          <li key={year} className="mz-timeline-year">
            <h3 className="mz-timeline-label">{year}</h3>
            <ul className="mz-exhibits">
              {ACHIEVEMENTS.filter((item) => item.year === year).sort((a, b) => a.sourceDate.localeCompare(b.sourceDate)).map((item) => <Exhibit key={item.id} item={item} />)}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mz-muted mz-wall-note">
        Çdo foto vjen nga i njëjti lajm ose postim që është burimi i arritjes, dhe poshtë saj është linku. Emrat e njerëzve nuk i shkruajmë.
        Je pjesë e njërës prej arritjeve dhe do që ta heqim? Kliko “Hiqe këtë”. E heqim brenda {REMOVAL_REQUEST.hours} orësh.
      </p>
    </section>
  );
}

/** The faculty's history, before the wall of achievements (#74). */
export function FacultyHistory() {
  return (
    <section className="mz-block" aria-labelledby="mz-history-title">
      <h2 id="mz-history-title">Historia e FIMK-së</h2>
      <p className="mz-muted">Nga një shkollë e lartë teknike në vitin 1961 deri te fakulteti i sotëm.</p>
      <ol className="mz-history">
        {FACULTY_HISTORY.items.map((item) => (
          <li key={item.year}>
            <span className="mz-history-year">{item.year}</span>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
      <p className="mz-muted mz-history-sources">
        Burimet:{' '}
        {FACULTY_HISTORY.sources.map((source, index) => (
          <span key={source.url}>
            {index > 0 ? ' · ' : null}
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.label}
              <span className="mz-visually-hidden"> (hapet në dritare të re)</span>
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}

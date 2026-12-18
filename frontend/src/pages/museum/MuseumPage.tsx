import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useState,
  type KeyboardEvent,
  type ReactNode
} from 'react';
import { Link, Navigate, Route, Routes, useNavigate, useSearchParams } from 'react-router-dom';
import QRCode from 'qrcode';
import { ACHIEVEMENTS, CAMPUSCARE_PROJECT, FACULTY, PROTOTYPE_NOTICE, REMOVAL_REQUEST } from './museumContent';
import type { Campus3DFailReason } from './campus3d/Campus3D';
import './museum.css';

// Public museum (M0). Open to everyone, no account needed.
// It reads only the static, sourced content in museumContent.ts. It never calls the private API.

const MUSEUM_TITLE = 'Muzeu virtual i FIMK-së';

function usePageTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} · CampusCare`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

function MuseumHeader() {
  return (
    <header className="mz-header">
      <Link to="/muzeu" className="mz-brand">
        <span className="mz-brand-mark" aria-hidden="true">M</span>
        <span>
          <strong>{MUSEUM_TITLE}</strong>
          <small>pjesë e CampusCare</small>
        </span>
      </Link>
      <nav aria-label="Muzeu" className="mz-header-nav">
        <Link to="/muzeu/kampusi">Kampusi</Link>
        <Link to="/muzeu/fimk">Salla e FIMK-së</Link>
        <Link to="/">CampusCare</Link>
      </nav>
    </header>
  );
}

function Entrance() {
  usePageTitle(MUSEUM_TITLE);
  return (
    <section className="mz-entrance" aria-labelledby="mz-entrance-title">
      <p className="mz-kicker">{FACULTY.university}</p>
      <h1 id="mz-entrance-title">
        Çdo gjeneratë lë diçka pas.
        <span>Çka do të lërë e jona?</span>
      </h1>
      <p className="mz-lead">
        Projektet, garat dhe njerëzit e {FACULTY.nameOf} në një vend. I hapur për këdo: studentë, nxënës, prindër dhe
        alumni.
      </p>
      <div className="mz-actions">
        <Link className="mz-button mz-button-primary" to="/muzeu/kampusi">Hyr në muze</Link>
        <Link className="mz-button" to="/muzeu/fimk">Shko drejt te salla e FIMK-së</Link>
      </div>
      <p className="mz-notice">{PROTOTYPE_NOTICE}</p>
    </section>
  );
}

// FL3 (#17): the one switch for the 3D campus. Decided on Saturday evening (G4). Off: the page is the drawing.
// To try the 3D on a preview or on the live site before switching it on, open /muzeu/kampusi?3d=1.
const SHOW_3D = false;

// Loaded only on /muzeu/kampusi, and only when the 3D is on. three.js never reaches other pages.
const Campus3D = lazy(() => import('./campus3d/Campus3D'));

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    // Give the test context back at once: browsers allow only a few at a time.
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

// If the 3D crashes, or its file does not arrive, the visitor sees the drawing. Never an empty space.
class Campus3DBoundary extends Component<{ onCrash: () => void; children: ReactNode }, { crashed: boolean }> {
  state = { crashed: false };

  static getDerivedStateFromError() {
    return { crashed: true };
  }

  componentDidCatch() {
    this.props.onCrash();
  }

  render() {
    return this.state.crashed ? null : this.props.children;
  }
}

function CampusDrawing({ onOpenFimk }: { onOpenFimk: () => void }) {
  const onKey = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpenFimk();
    }
  };

  return (
    <svg viewBox="0 0 640 380" role="group" aria-label="Ilustrim i kampusit">
      <rect className="mz-map-ground" x="0" y="0" width="640" height="380" rx="18" />
      <path className="mz-map-path" d="M40 300 C180 260 260 300 340 240 S520 150 610 170" />
      <path className="mz-map-path" d="M320 360 C330 300 300 240 330 180 S350 80 330 20" />
      <circle className="mz-map-tree" cx="110" cy="230" r="14" />
      <circle className="mz-map-tree" cx="140" cy="250" r="10" />
      <circle className="mz-map-tree" cx="560" cy="250" r="16" />
      <circle className="mz-map-tree" cx="420" cy="320" r="12" />
      <g className="mz-map-soon" aria-hidden="true">
        <rect x="70" y="80" width="130" height="90" rx="8" />
        <text x="135" y="130">së shpejti</text>
      </g>
      <g className="mz-map-soon" aria-hidden="true">
        <rect x="440" y="40" width="140" height="80" rx="8" />
        <text x="510" y="85">së shpejti</text>
      </g>
      <g className="mz-map-soon" aria-hidden="true">
        <rect x="460" y="270" width="120" height="70" rx="8" />
        <text x="520" y="310">së shpejti</text>
      </g>
      <g
        className="mz-map-active"
        role="link"
        tabIndex={0}
        aria-label="Hape sallën e FIMK-së"
        onClick={onOpenFimk}
        onKeyDown={onKey}
      >
        <rect x="220" y="110" width="190" height="110" rx="10" />
        <rect className="mz-map-door" x="300" y="180" width="30" height="40" rx="4" />
        <text className="mz-map-label" x="315" y="155">FIMK</text>
      </g>
    </svg>
  );
}

function CampusMap() {
  usePageTitle(`Kampusi · ${MUSEUM_TITLE}`);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const want3D = SHOW_3D || searchParams.get('3d') === '1';
  const [failReason, setFailReason] = useState<Campus3DFailReason | null>(() =>
    want3D && !hasWebGL() ? 'no-webgl' : null
  );

  const openFimk = useCallback(() => navigate('/muzeu/fimk'), [navigate]);
  // The component promises to call this at most once. Keep the first reason anyway.
  const onFail = useCallback((reason: Campus3DFailReason) => {
    setFailReason((current) => current ?? reason);
  }, []);
  const onCrash = useCallback(() => onFail('load-error'), [onFail]);

  const show3D = want3D && failReason === null;

  return (
    <section className="mz-section" aria-labelledby="mz-campus-title">
      <p className="mz-kicker">Hapi 1</p>
      <h1 id="mz-campus-title">Kampusi</h1>
      <p className="mz-lead">Zgjidh një ndërtesë. Tani është e hapur vetëm FIMK-ja. Të tjerat vijnë më vonë.</p>
      <figure className="mz-map" data-campus-view={show3D ? '3d' : 'drawing'} data-3d-fail={failReason ?? undefined}>
        {show3D ? (
          <div className="mz-3d-slot">
            <Campus3DBoundary onCrash={onCrash}>
              <Suspense fallback={<CampusDrawing onOpenFimk={openFimk} />}>
                <Campus3D onOpenFimk={openFimk} onFail={onFail} />
              </Suspense>
            </Campus3DBoundary>
          </div>
        ) : (
          <>
            <CampusDrawing onOpenFimk={openFimk} />
            <figcaption>Ilustrim i thjeshtë, jo hartë e saktë e kampusit.</figcaption>
          </>
        )}
      </figure>
      <div className="mz-actions">
        <Link className="mz-button mz-button-primary" to="/muzeu/fimk">Hyr në FIMK</Link>
      </div>
    </section>
  );
}

function ActionCards() {
  const cards = [
    {
      kicker: 'Të frymëzoi një garë?',
      title: 'Shiko hackathonet dhe mundësitë e tanishme',
      to: '/opportunities'
    },
    {
      kicker: 'Do të ndërtosh diçka të ngjashme?',
      title: 'Gjej shokë ekipi sipas aftësive',
      to: '/skill-map'
    },
    {
      kicker: 'Jeta studentore nuk është vetëm arritje.',
      title: 'Të duhet ndihmë? Pyet anonimisht',
      to: '/silent-help'
    }
  ];
  return (
    <section className="mz-block" aria-labelledby="mz-action-title">
      <h2 id="mz-action-title">Nga kujtesa te veprimi</h2>
      <p className="mz-muted">Muzeu tregon çka kemi bërë. CampusCare të ndihmon të marrësh pjesë sot.</p>
      <div className="mz-action-grid">
        {cards.map((card) => (
          <Link key={card.to} className="mz-action" to={card.to}>
            <span>{card.kicker}</span>
            <strong>{card.title}</strong>
            <small>Hapet në CampusCare, kërkon llogari</small>
          </Link>
        ))}
      </div>
    </section>
  );
}

function FacultyHall() {
  usePageTitle(`Salla e FIMK-së · ${MUSEUM_TITLE}`);
  const comingSoon = ['Origjina: historia e fakultetit', 'Njerëzit dhe zërat', 'Klubet', 'Ecja në fakultet', 'Muri i së ardhmes'];

  return (
    <section className="mz-section" aria-labelledby="mz-hall-title">
      <p className="mz-kicker">Hapi 2 · {FACULTY.shortName}</p>
      <h1 id="mz-hall-title">{FACULTY.name}</h1>
      <p className="mz-lead">
        Çka kanë arritur studentët para teje, dhe si mund të bëhesh edhe ti pjesë e kapitullit të ardhshëm.
      </p>

      <section className="mz-block" aria-labelledby="mz-wall-title">
        <h2 id="mz-wall-title">Muri i arritjeve</h2>
        <p className="mz-muted">Secila arritje ka burimin e vet. Emrat dhe fotot i shtojmë vetëm me pëlqimin e njerëzve.</p>
        <p className="mz-muted">
          Je pjesë e njërës prej tyre dhe do që ta heqim? Kliko “Hiqe këtë”. E heqim brenda {REMOVAL_REQUEST.hours} orësh.
        </p>
        <ol className="mz-wall">
          {ACHIEVEMENTS.map((item) => (
            <li key={item.id} className="mz-card">
              <div className="mz-card-top">
                <span className="mz-year">{item.year}</span>
                <span className="mz-result">{item.result}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <ul className="mz-tags" aria-label="Fusha">
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <a className="mz-source" href={item.sourceUrl} target="_blank" rel="noreferrer">
                Burimi: {item.sourceName}, {formatDate(item.sourceDate)}
                <span className="mz-visually-hidden"> (hapet në dritare të re)</span>
              </a>
              <a className="mz-remove" href={REMOVAL_REQUEST.url(item.title)} target="_blank" rel="noreferrer">
                Hiqe këtë
                <span className="mz-visually-hidden">: {item.title}. Hapet {REMOVAL_REQUEST.contactLabel}, në dritare të re</span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="mz-block" aria-labelledby="mz-lab-title">
        <h2 id="mz-lab-title">Laboratori i inovacionit</h2>
        <Link className="mz-project-link" to="/muzeu/fimk/campuscare">
          <span className="mz-kicker">Projekt studentor</span>
          <strong>{CAMPUSCARE_PROJECT.title}</strong>
          <span>{CAMPUSCARE_PROJECT.idea}</span>
        </Link>
      </section>

      <ActionCards />

      <section className="mz-block" aria-labelledby="mz-soon-title">
        <h2 id="mz-soon-title">Së shpejti në muze</h2>
        <ul className="mz-soon-list">
          {comingSoon.map((room) => <li key={room}>{room}</li>)}
        </ul>
      </section>
    </section>
  );
}

function ProjectPage() {
  usePageTitle(`${CAMPUSCARE_PROJECT.title} · ${MUSEUM_TITLE}`);
  const project = CAMPUSCARE_PROJECT;
  return (
    <section className="mz-section" aria-labelledby="mz-project-title">
      <p className="mz-kicker">Laboratori i inovacionit</p>
      <h1 id="mz-project-title">{project.title}</h1>
      <div className="mz-project-grid">
        <article className="mz-card">
          <h2>Problemi</h2>
          <p>{project.problem}</p>
        </article>
        <article className="mz-card">
          <h2>Ideja</h2>
          <p>{project.idea}</p>
        </article>
        <article className="mz-card">
          <h2>Çka ndërtuam</h2>
          <ul className="mz-list">
            {project.built.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </article>
        <article className="mz-card">
          <h2>Teknologjitë</h2>
          <ul className="mz-tags">
            {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
          <h2>Ekipi</h2>
          <p>{project.team}</p>
          <a className="mz-source" href={project.repoUrl} target="_blank" rel="noreferrer">
            Kodi në GitHub
            <span className="mz-visually-hidden"> (hapet në dritare të re)</span>
          </a>
        </article>
      </div>
      <div className="mz-actions">
        <Link className="mz-button mz-button-primary" to="/">Hape CampusCare</Link>
        <Link className="mz-button" to="/muzeu/fimk">Kthehu te salla</Link>
      </div>
    </section>
  );
}

function PhoneQr() {
  const [src, setSrc] = useState('');
  const url = `${window.location.origin}/muzeu`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, { margin: 1, width: 240, color: { dark: '#1d2a2e', light: '#ffffff' } })
      .then((data) => {
        if (active) setSrc(data);
      })
      .catch(() => {
        if (active) setSrc('');
      });
    return () => {
      active = false;
    };
  }, [url]);

  return (
    <aside className="mz-qr" aria-labelledby="mz-qr-title">
      {src ? <img src={src} width={120} height={120} alt={`Kodi QR për ${url}`} /> : null}
      <div>
        <h2 id="mz-qr-title">Hape në telefon</h2>
        <p>Skano kodin. Muzeu hapet pa llogari.</p>
        <p className="mz-muted mz-url">{url}</p>
      </div>
    </aside>
  );
}

function MuseumFooter() {
  return (
    <footer className="mz-footer">
      <PhoneQr />
      <div className="mz-about">
        <h2>Rreth muzeut</h2>
        <p>
          Prototip (M0) i ekipit CampusCare për UPSHIFT Mitrovica 2026. Arritjet merren nga lajmet publike në umib.net,
          me link te burimi dhe me përmbledhjen tonë.
        </p>
        <p>Emrat dhe fotot e njerëzve shtohen vetëm me pëlqimin e tyre. Muzeu nuk tregon asnjë të dhënë private nga CampusCare.</p>
        <p>
          {PROTOTYPE_NOTICE} Diçka duhet hequr? Na shkruaj te{' '}
          <a href={REMOVAL_REQUEST.url('kërkesë')} target="_blank" rel="noreferrer">
            {REMOVAL_REQUEST.contactLabel}
          </a>
          . E heqim brenda {REMOVAL_REQUEST.hours} orësh.
        </p>
      </div>
    </footer>
  );
}

function formatDate(iso: string) {
  const [year, month, day] = iso.split('-');
  return `${day}.${month}.${year}`;
}

export default function MuseumPage() {
  return (
    <div className="mz-page" lang="sq">
      <a className="mz-skip" href="#mz-main">Kalo te përmbajtja</a>
      <MuseumHeader />
      <main id="mz-main" className="mz-main">
        <Routes>
          <Route index element={<Entrance />} />
          <Route path="kampusi" element={<CampusMap />} />
          <Route path="fimk" element={<FacultyHall />} />
          <Route path="fimk/campuscare" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/muzeu" replace />} />
        </Routes>
      </main>
      <MuseumFooter />
    </div>
  );
}

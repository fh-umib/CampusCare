import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useState,
  type ReactNode
} from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import QRCode from 'qrcode';
import { ReadableToggle } from '../../components/theme/ReadableToggle';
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

function MuseumHeader({ campusOpen }: { campusOpen: boolean }) {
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
        {campusOpen ? <Link to="/muzeu">Kampusi</Link> : null}
        <Link to="/muzeu/fimk">Muzeu i FIMK-së</Link>
        <Link to="/njoftimet">Njoftimet</Link>
        <Link to="/">CampusCare</Link>
        <ReadableToggle className="mz-readable" />
      </nav>
    </header>
  );
}

// #61 (Genti's plan): /muzeu opens on the 3D campus. Campus3D does the rest by itself:
// the view from above, the film, and the choice of faculty. FIMK opens the museum (/muzeu/fimk).
// When the 3D cannot run (no WebGL, the file does not arrive, it crashes or reports onFail),
// the visitor goes straight to the museum. Nobody is left outside.

// The one switch. If the 3D is not ready, set it to false and /muzeu opens the museum.
// Per visit: ?3d=0 skips the 3D (for a weak connection at the demo), ?3d=1 tries it while the switch is off.
const SHOW_3D = true;
// If the 3D file has not arrived by then, go to the museum. The film has its own limit inside Campus3D.
const LOAD_TIMEOUT_MS = 12_000;

// Loaded only on /muzeu, and only when the 3D is wanted. three.js never reaches other pages.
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

function want3D(searchParams: URLSearchParams) {
  const asked = searchParams.get('3d');
  if (asked === '0') return false;
  if (asked === '1') return true;
  return SHOW_3D;
}

// If the 3D crashes, or its file does not arrive, the page sends the visitor to the museum.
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

// Rendered next to Campus3D inside the same Suspense, so it mounts only once the 3D file has arrived.
function Arrived({ onArrive }: { onArrive: () => void }) {
  useEffect(() => {
    onArrive();
  }, [onArrive]);
  return null;
}

type CampusHomeProps = {
  failReason: Campus3DFailReason | null;
  onFail: (reason: Campus3DFailReason) => void;
};

function CampusHome({ failReason, onFail }: CampusHomeProps) {
  usePageTitle(`Kampusi · ${MUSEUM_TITLE}`);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const wanted = want3D(searchParams);
  const [webgl] = useState(() => !wanted || hasWebGL());
  const [arrived, setArrived] = useState(false);

  const openFimk = useCallback(() => navigate('/muzeu/fimk'), [navigate]);
  const onCrash = useCallback(() => onFail('load-error'), [onFail]);
  const onArrive = useCallback(() => setArrived(true), []);

  useEffect(() => {
    if (wanted && !webgl) onFail('no-webgl');
  }, [wanted, webgl, onFail]);

  useEffect(() => {
    if (!wanted || !webgl || arrived || failReason !== null) return;
    const timer = window.setTimeout(() => onFail('timeout'), LOAD_TIMEOUT_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [wanted, webgl, arrived, failReason, onFail]);

  if (!wanted || !webgl || failReason !== null) {
    return <Navigate to="/muzeu/fimk" replace />;
  }

  return (
    <section className="mz-section mz-campus-home" aria-labelledby="mz-campus-title">
      <h1 id="mz-campus-title" className="mz-visually-hidden">Kampusi i UMIB-së</h1>
      <figure className="mz-map" data-campus-view="3d">
        <div className="mz-3d-slot">
          <Campus3DBoundary onCrash={onCrash}>
            <Suspense
              fallback={
                <p className="mz-3d-wait" role="status">
                  Po hapet kampusi…
                </p>
              }
            >
              <Arrived onArrive={onArrive} />
              <Campus3D onOpenFimk={openFimk} onFail={onFail} />
            </Suspense>
          </Campus3DBoundary>
        </div>
      </figure>
      <p className="mz-skip-3d">
        <Link to="/muzeu/fimk">Hyr direkt në muze, pa kampusin 3D</Link>
      </p>
    </section>
  );
}

// Old links and QR codes pointed to /muzeu/kampusi. Keep them working.
function OldCampusLink() {
  const { search } = useLocation();
  return <Navigate to={{ pathname: '/muzeu', search }} replace />;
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
      <figure className="mz-hero">
        <img
          src="/media/fimk-hyrja-1600.webp"
          srcSet="/media/fimk-hyrja-800.webp 800w, /media/fimk-hyrja-1600.webp 1600w"
          sizes="(max-width: 1080px) 100vw, 1040px"
          width={1600}
          height={900}
          fetchPriority="high"
          alt="Hyrja e FIMK-së: ndërtesë me fasadë bezhë dhe dritare të mëdha xhami. Mbi hyrje është tabela e fakultetit, para saj shkallë të gjera, dhe në të djathtë një rampë me parmakë."
        />
        <figcaption>Hyrja e fakultetit, nga modeli ynë 3D i kampusit. Këtu ndalet videoja dhe nis muzeu.</figcaption>
      </figure>
      <p className="mz-kicker">Muzeu · {FACULTY.shortName}</p>
      <h1 id="mz-hall-title">{FACULTY.name}</h1>
      <p className="mz-lead">
        Çka kanë arritur studentët para teje, dhe si mund të bëhesh edhe ti pjesë e kapitullit të ardhshëm.
      </p>
      <p className="mz-notice">{PROTOTYPE_NOTICE}</p>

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
  // Kept here, not in CampusHome, so that after one failure the header stops offering the campus.
  const [campusFail, setCampusFail] = useState<Campus3DFailReason | null>(null);
  // Campus3D promises to call onFail at most once. Keep the first reason anyway.
  const onCampusFail = useCallback((reason: Campus3DFailReason) => {
    setCampusFail((current) => current ?? reason);
  }, []);

  return (
    <div className="mz-page" lang="sq">
      <a className="mz-skip" href="#mz-main">Kalo te përmbajtja</a>
      <MuseumHeader campusOpen={SHOW_3D && campusFail === null} />
      <main id="mz-main" className="mz-main">
        <Routes>
          <Route index element={<CampusHome failReason={campusFail} onFail={onCampusFail} />} />
          <Route path="kampusi" element={<OldCampusLink />} />
          <Route path="fimk" element={<FacultyHall />} />
          <Route path="fimk/campuscare" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/muzeu" replace />} />
        </Routes>
      </main>
      <MuseumFooter />
    </div>
  );
}

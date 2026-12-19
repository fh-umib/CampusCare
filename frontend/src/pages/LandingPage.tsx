import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CampusCareLogoMark } from '../components/brand/CampusCareLogoMark';
import { useAuth } from '../context/AuthContext';
import { ReadableToggle } from '../components/theme/ReadableToggle';
import { ThemeToggle } from '../components/theme/ThemeToggle';
import { sq } from '../i18n/sq';

const t = sq.landing;

type IconName =
  | 'help'
  | 'skills'
  | 'stress'
  | 'mood'
  | 'lostFound'
  | 'dashboard'
  | 'student'
  | 'mentor'
  | 'admin'
  | 'privacy'
  | 'workspace'
  | 'connected'
  | 'question'
  | 'visibility'
  | 'context'
  | 'arrow'
  | 'profile'
  | 'announcement'
  | 'museum'
  | 'cube';

const iconPaths: Record<IconName, ReactNode> = {
  help: (
    <>
      <path d="M12 3.5 20 7v5.8c0 4.5-3.1 7.3-8 9.2-4.9-1.9-8-4.7-8-9.2V7l8-3.5Z" />
      <path d="M8.3 10h7.4v5H12l-2.7 2v-2h-1v-5Z" />
    </>
  ),
  skills: (
    <>
      <circle cx="6" cy="12" r="2.4" />
      <circle cx="18" cy="6" r="2.4" />
      <circle cx="18" cy="18" r="2.4" />
      <path d="m8.2 10.9 7.6-3.8M8.2 13.1l7.6 3.8" />
    </>
  ),
  stress: (
    <>
      <path d="M3 13h4l2-6 3.2 11 2.5-8 1.8 3H21" />
      <path d="M4 21h16" />
    </>
  ),
  mood: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.2 10h.1M15.7 10h.1M7.8 15c1.2 1.5 2.6 2.2 4.2 2.2s3-.7 4.2-2.2" />
      <path d="M4.5 19.5c3-1.2 5.6-1.2 7.8 0 2.2 1.1 4.6 1.1 7.2 0" />
    </>
  ),
  lostFound: (
    <>
      <path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="4" rx="1.5" />
      <rect x="14" y="11" width="7" height="10" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  student: (
    <>
      <path d="m3.5 9 8.5-4.5L20.5 9 12 13.5 3.5 9Z" />
      <path d="M7 11.2v4.2c2.9 2.2 7.1 2.2 10 0v-4.2M20.5 9v5" />
    </>
  ),
  mentor: (
    <>
      <circle cx="8.5" cy="8" r="3" />
      <path d="M3.5 20c.4-4.1 2.1-6.1 5-6.1 2.3 0 3.9 1.2 4.7 3.4" />
      <path d="M15 5h5v5M20 5l-6.2 6.2M16 19h5" />
    </>
  ),
  admin: (
    <>
      <path d="M12 3.5 19 6v5.2c0 4.4-2.4 7.5-7 9.3-4.6-1.8-7-4.9-7-9.3V6l7-2.5Z" />
      <rect x="9" y="10" width="6" height="5" rx="1.2" />
      <path d="M10.5 10V8.8a1.5 1.5 0 0 1 3 0V10" />
    </>
  ),
  privacy: (
    <>
      <path d="M12 3.5 19 6v5.2c0 4.4-2.4 7.5-7 9.3-4.6-1.8-7-4.9-7-9.3V6l7-2.5Z" />
      <path d="m9.4 12.2 1.7 1.8 3.8-4" />
    </>
  ),
  workspace: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
  connected: (
    <>
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="m7.7 7.1 3.2 8.9M16.3 7.1 13.1 16M8 6h8" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.8 9a2.4 2.4 0 1 1 3.4 2.2c-.8.4-1.2 1-1.2 1.8M12 17h.1" />
    </>
  ),
  visibility: (
    <>
      <path d="M3 12s3.2-5 9-5 9 5 9 5-3.2 5-9 5-9-5-9-5Z" />
      <circle cx="12" cy="12" r="2.4" />
    </>
  ),
  context: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M3.5 20c.4-4 2.4-6 5.5-6s5.1 2 5.5 6M14 15c3.5-.4 5.6 1.3 6.2 4.5" />
    </>
  ),
  arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
  profile: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 21c.5-4.5 2.8-7 7-7s6.5 2.5 7 7" />
    </>
  ),
  announcement: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1Z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
    </>
  ),
  museum: (
    <>
      <path d="M3 9.5 12 4l9 5.5M4.5 20h15M3.5 22h17" />
      <path d="M6 10.5V18M10 10.5V18M14 10.5V18M18 10.5V18" />
    </>
  ),
  cube: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>
  )
};

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

const entry = sq.entry.cards;
const roles = [
  { icon: 'student' as IconName, card: entry.student, to: '/register?role=student', admin: false },
  { icon: 'mentor' as IconName, card: entry.mentor, to: '/register?role=mentor', admin: false },
  { icon: 'admin' as IconName, card: entry.admin, to: '/login?role=admin', admin: true }
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const startTo = isAuthenticated ? '/dashboard' : '/start';
  const startLabel = isAuthenticated ? t.nav.dashboard : t.start;

  return (
    <main className="ln-page" lang="sq">
      <style>{`
        /* Landing page (#74, round 2): one green, real fonts, the real 3D campus, no template effects. */
        .ln-page {
          --ln-bg: var(--cc-bg, #f4f8fc);
          --ln-surface: var(--cc-surface, #fff);
          --ln-soft: var(--cc-surface-soft, #f8fbfd);
          --ln-text: var(--cc-text, #0b1d35);
          --ln-muted: var(--cc-muted, #526579);
          --ln-border: #d6e2ea;
          --ln-green: #087f72;
          --ln-green-strong: #066b60;
          --ln-green-soft: #e3f4f1;
          --ln-on-green: #fff;
          min-height: 100vh; overflow-x: hidden; color: var(--ln-text); background: var(--ln-bg);
          font-family: "DM Sans", system-ui, sans-serif; font-size: 1rem; line-height: 1.6;
        }
        :root[data-theme="dark"] .ln-page {
          --ln-border: var(--cc-border, #355164);
          --ln-green: #67e3d6;
          --ln-green-strong: #8ceadd;
          --ln-green-soft: rgba(103,227,214,.12);
          --ln-on-green: #062420;
        }
        .ln-page *, .ln-page *::before, .ln-page *::after { box-sizing: border-box; }
        .ln-page :is(h1, h2, h3) { font-family: "Sora", system-ui, sans-serif; color: var(--ln-text); letter-spacing: -0.01em; }
        .ln-page a:focus-visible { outline: 3px solid var(--ln-green); outline-offset: 3px; }
        .ln-wrap { width: min(100% - 2rem, 1180px); margin: 0 auto; }

        .ln-header { border-bottom: 1px solid var(--ln-border); background: var(--ln-surface); }
        .ln-header-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 68px; }
        .ln-brand { display: inline-flex; align-items: center; gap: .7rem; color: var(--ln-text); text-decoration: none; }
        .ln-brand-text { display: flex; flex-direction: column; line-height: 1.2; }
        .ln-brand-name { font-family: "Sora", sans-serif; font-size: 1.05rem; font-weight: 700; }
        .ln-brand-tag { color: var(--ln-muted); font-size: .875rem; }
        .ln-nav { display: flex; align-items: center; gap: .25rem; }
        .ln-nav-links { display: flex; align-items: center; gap: .1rem; }
        .ln-nav-link { display: inline-flex; min-height: 44px; align-items: center; padding: 0 .8rem; border-radius: 10px; color: var(--ln-text); font-size: .95rem; font-weight: 500; text-decoration: none; }
        .ln-nav-link:hover { color: var(--ln-green); background: var(--ln-green-soft); }
        .ln-nav-tools { display: flex; align-items: center; gap: .35rem; margin: 0 .35rem; }
        .ln-nav-actions { display: flex; gap: .4rem; }

        .ln-btn { display: inline-flex; min-height: 46px; align-items: center; justify-content: center; gap: .5rem; border: 1px solid transparent; border-radius: 12px; padding: .6rem 1.1rem; font-size: 1rem; font-weight: 700; line-height: 1.2; text-decoration: none; transition: background-color .15s ease, border-color .15s ease; }
        .ln-btn-primary { color: var(--ln-on-green); background: var(--ln-green); }
        .ln-btn-primary:hover { background: var(--ln-green-strong); }
        .ln-btn-outline { border-color: var(--ln-border); color: var(--ln-text); background: var(--ln-surface); }
        .ln-btn-outline:hover { border-color: var(--ln-green); color: var(--ln-green); }
        .ln-btn-big { min-height: 58px; padding: .85rem 1.5rem; font-size: 1.1rem; }

        .ln-hero { padding: 3.5rem 0 4rem; }
        .ln-hero-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); align-items: center; gap: 3rem; }
        .ln-label { margin: 0 0 .9rem; color: var(--ln-green); font-size: .875rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
        .ln-hero h1 { margin: 0; font-size: clamp(2.1rem, 4.4vw, 3.5rem); font-weight: 700; line-height: 1.1; }
        .ln-hero h1 span { color: var(--ln-green); }
        .ln-lead { max-width: 34rem; margin: 1.1rem 0 0; color: var(--ln-muted); font-size: 1.1rem; }
        .ln-hero-actions { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1.75rem; }
        .ln-hero-actions .ln-btn-big { width: 100%; max-width: 26rem; }
        .ln-campus { display: block; margin: 0; color: inherit; text-decoration: none; }
        .ln-campus-frame { overflow: hidden; border: 1px solid var(--ln-border); border-radius: 20px; background: var(--ln-soft); }
        .ln-campus img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; transition: transform .4s ease; }
        .ln-campus:hover img { transform: scale(1.02); }
        .ln-campus figcaption { display: flex; align-items: center; gap: .5rem; margin-top: .7rem; color: var(--ln-muted); font-size: .95rem; }
        .ln-campus figcaption svg { flex: none; color: var(--ln-green); }

        .ln-section { padding: 3.5rem 0; }
        .ln-section + .ln-section { border-top: 1px solid var(--ln-border); }
        .ln-head { max-width: 44rem; margin-bottom: 1.75rem; }
        .ln-head h2 { margin: 0; font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 700; line-height: 1.2; }
        .ln-head p { margin: .6rem 0 0; color: var(--ln-muted); font-size: 1.05rem; }
        .ln-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
        .ln-card { display: flex; flex-direction: column; gap: .5rem; border: 1px solid var(--ln-border); border-radius: 16px; padding: 1.35rem; background: var(--ln-surface); color: var(--ln-text); text-decoration: none; }
        a.ln-card:hover { border-color: var(--ln-green); }
        .ln-icon { display: inline-flex; width: 46px; height: 46px; flex: none; align-items: center; justify-content: center; border-radius: 12px; color: var(--ln-green); background: var(--ln-green-soft); }
        .ln-card h3 { margin: .45rem 0 0; font-size: 1.2rem; font-weight: 700; line-height: 1.3; }
        .ln-card p { margin: 0; color: var(--ln-muted); font-size: 1rem; }
        .ln-card-action { display: inline-flex; align-items: center; gap: .4rem; margin-top: auto; padding-top: .6rem; color: var(--ln-green); font-weight: 700; }
        .ln-modules { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem 2rem; margin: 0; padding: 0; list-style: none; }
        .ln-module { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .9rem; }
        .ln-module h3 { margin: 0; font-size: 1.1rem; font-weight: 700; }
        .ln-module p { margin: .25rem 0 0; color: var(--ln-muted); }
        .ln-role ul { display: grid; gap: .35rem; margin: .3rem 0 0; padding: 0 0 0 1.1rem; color: var(--ln-muted); }
        .ln-role li { list-style: disc; }
        .ln-role li::marker { color: var(--ln-green); }
        .ln-role-note { color: var(--ln-muted); font-size: .9rem; }

        .ln-final { padding: 0 0 4rem; }
        .ln-final-box { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.25rem; border-radius: 20px; padding: 2rem; background: var(--ln-green-soft); }
        .ln-final-box h2 { margin: 0; font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 700; }
        .ln-final-box p { margin: .4rem 0 0; color: var(--ln-muted); }
        .ln-final-actions { display: flex; gap: .6rem; }

        .ln-footer { padding: 2.5rem 0 2rem; border-top: 1px solid var(--ln-border); background: var(--ln-surface); }
        .ln-footer-grid { display: grid; grid-template-columns: minmax(0, 1.6fr) repeat(2, minmax(0, 1fr)); gap: 2rem; }
        .ln-footer-copy { max-width: 26rem; margin: .8rem 0 0; color: var(--ln-muted); }
        .ln-footer h3 { margin: 0 0 .6rem; font-size: 1rem; font-weight: 700; }
        .ln-footer-link { display: block; padding: .25rem 0; color: var(--ln-muted); text-decoration: none; }
        .ln-footer-link:hover { color: var(--ln-green); text-decoration: underline; }
        .ln-footer-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem 1.5rem; margin-top: 2rem; padding-top: 1.25rem; border-top: 1px solid var(--ln-border); color: var(--ln-muted); font-size: .9rem; }

        @media (max-width: 960px) {
          .ln-hero-grid { grid-template-columns: 1fr; gap: 2rem; }
          .ln-grid-3, .ln-modules { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 760px) {
          .ln-header-row { flex-wrap: wrap; gap: .35rem .75rem; padding: .55rem 0 .6rem; min-height: 0; }
          .ln-brand-tag { display: none; }
          .ln-nav { display: contents; }
          .ln-nav-tools { order: 1; margin: 0 0 0 auto; }
          .ln-nav-links { order: 2; flex: 1 1 100%; margin: 0 -.8rem; }
          .ln-nav-link { min-height: 40px; }
          .ln-nav-actions { order: 3; flex: 1 1 100%; }
          .ln-nav-actions .ln-btn { flex: 1; min-height: 44px; }
          .ln-hero { padding: 1.75rem 0 2.5rem; }
          .ln-lead { font-size: 1rem; }
          .ln-hero-actions .ln-btn-big { max-width: none; }
          .ln-section { padding: 2.5rem 0; }
          .ln-grid-3, .ln-modules, .ln-footer-grid { grid-template-columns: 1fr; }
          .ln-modules { gap: 1.1rem; }
          .ln-role ul { display: none; }
          .ln-final-box { padding: 1.4rem; }
          .ln-final-actions { flex: 1 1 100%; }
          .ln-final-actions .ln-btn { flex: 1; }
        }
        @media (prefers-reduced-motion: reduce) { .ln-campus img { transition: none; } .ln-campus:hover img { transform: none; } }
      `}</style>

      <header className="ln-header">
        <div className="ln-wrap ln-header-row">
          <Link className="ln-brand" to="/">
            <CampusCareLogoMark size={40} variant="light" />
            <span className="ln-brand-text">
              <span className="ln-brand-name">CampusCare</span>
              <span className="ln-brand-tag">{t.tagline}</span>
            </span>
          </Link>
          <nav className="ln-nav" aria-label={t.nav.label}>
            <div className="ln-nav-links">
              <Link className="ln-nav-link" to="/njoftimet">{sq.nav.announcements}</Link>
              <Link className="ln-nav-link" to="/pyet">Pyet</Link>
              <Link className="ln-nav-link" to="/muzeu">Muzeu</Link>
            </div>
            <div className="ln-nav-tools">
              <ReadableToggle />
              <ThemeToggle />
            </div>
            <div className="ln-nav-actions">
              <Link className="ln-btn ln-btn-primary" to={startTo}>{startLabel}</Link>
              {isAuthenticated ? null : <Link className="ln-btn ln-btn-outline" to="/login">{t.login}</Link>}
            </div>
          </nav>
        </div>
      </header>

      <section className="ln-hero" aria-labelledby="ln-title">
        <div className="ln-wrap ln-hero-grid">
          <div>
            <p className="ln-label">{t.eyebrow}</p>
            <h1 id="ln-title">{t.title} <span>{t.titleAccent}</span></h1>
            <p className="ln-lead">{t.lead}</p>
            <div className="ln-hero-actions">
              <Link className="ln-btn ln-btn-primary ln-btn-big" to="/muzeu"><Icon name="cube" size={22} />{t.cta3d}<Icon name="arrow" size={20} /></Link>
            </div>
          </div>
          <Link className="ln-campus" to="/muzeu">
            <figure style={{ margin: 0 }}>
              <div className="ln-campus-frame">
                <img src="/media/kampusi-3d-1280.webp" width={1280} height={800} alt={t.campus.alt} fetchPriority="high" />
              </div>
              <figcaption><Icon name="cube" size={18} />{t.campus.caption}</figcaption>
            </figure>
          </Link>
        </div>
      </section>

      <section className="ln-section" aria-labelledby="ln-open-title">
        <div className="ln-wrap">
          <div className="ln-head">
            <h2 id="ln-open-title">{t.open.title}</h2>
            <p>{t.open.text}</p>
          </div>
          <div className="ln-grid-3">
            {t.open.cards.map((card) => (
              <Link className="ln-card" key={card.to} to={card.to}>
                <span className="ln-icon"><Icon name={card.icon as IconName} /></span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="ln-card-action">{card.action}<Icon name="arrow" size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ln-section" id="modules" aria-labelledby="ln-modules-title">
        <div className="ln-wrap">
          <div className="ln-head">
            <h2 id="ln-modules-title">{t.modules.title}</h2>
            <p>{t.modules.text}</p>
          </div>
          <ul className="ln-modules">
            {t.modules.items.map((module) => (
              <li className="ln-module" key={module.title}>
                <span className="ln-icon"><Icon name={module.icon as IconName} /></span>
                <div>
                  <h3>{module.title}</h3>
                  <p>{module.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ln-section" id="roles" aria-labelledby="ln-roles-title">
        <div className="ln-wrap">
          <div className="ln-head">
            <h2 id="ln-roles-title">{t.roles.title}</h2>
            <p>{t.roles.text}</p>
          </div>
          <div className="ln-grid-3">
            {roles.map((role) => (
              <Link className="ln-card ln-role" key={role.to} to={role.to}>
                <span className="ln-icon"><Icon name={role.icon} /></span>
                <h3>{role.card.title}</h3>
                <p>{role.card.description}</p>
                <ul>
                  {role.card.features.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {role.admin ? <p className="ln-role-note">{t.roles.adminNote}</p> : null}
                <span className="ln-card-action">{role.card.action}<Icon name="arrow" size={18} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ln-final" aria-labelledby="ln-final-title">
        <div className="ln-wrap">
          <div className="ln-final-box">
            <div>
              <h2 id="ln-final-title">{t.final.title}</h2>
              <p>{t.final.text}</p>
            </div>
            <div className="ln-final-actions">
              <Link className="ln-btn ln-btn-primary" to={startTo}>{startLabel}<Icon name="arrow" size={18} /></Link>
              {isAuthenticated ? null : <Link className="ln-btn ln-btn-outline" to="/login">{t.login}</Link>}
            </div>
          </div>
        </div>
      </section>

      <footer className="ln-footer">
        <div className="ln-wrap">
          <div className="ln-footer-grid">
            <div>
              <Link className="ln-brand" to="/">
                <CampusCareLogoMark size={40} variant="light" />
                <span className="ln-brand-text">
                  <span className="ln-brand-name">CampusCare</span>
                  <span className="ln-brand-tag">{t.tagline}</span>
                </span>
              </Link>
              <p className="ln-footer-copy">{t.footer.copy}</p>
            </div>
            <div>
              <h3>{t.footer.open}</h3>
              <Link className="ln-footer-link" to="/njoftimet">{sq.nav.announcements}</Link>
              <Link className="ln-footer-link" to="/pyet">{sq.nav.askCampusCare}</Link>
              <Link className="ln-footer-link" to="/muzeu">Muzeu i FIMK-së</Link>
            </div>
            <div>
              <h3>{t.footer.access}</h3>
              <Link className="ln-footer-link" to="/login">{t.login}</Link>
              <Link className="ln-footer-link" to="/register?role=student">{t.footer.student}</Link>
              <Link className="ln-footer-link" to="/register?role=mentor">{t.footer.mentor}</Link>
              <Link className="ln-footer-link" to="/login?role=admin">{t.footer.admin}</Link>
            </div>
          </div>
          <div className="ln-footer-bottom">
            <span>{t.footer.bottomLeft}</span>
            <span>{t.footer.bottomRight}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

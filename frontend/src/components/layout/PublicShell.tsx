import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CampusCareLogoMark } from '../brand/CampusCareLogoMark';
import { useAuth } from '../../context/AuthContext';

/**
 * Frame for the public Albanian pages (Njoftimet, Pyet). Open without an account,
 * phone first, readable in light and dark mode.
 */
export function PublicShell({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const link = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-bold ${
      isActive ? 'bg-[var(--cc-accent)] text-white dark:text-[#06261f]' : 'text-[var(--cc-text)] hover:bg-[var(--cc-surface-soft)]'
    }`;

  return (
    <div lang="sq" className="min-h-screen bg-[var(--cc-bg)] text-[var(--cc-text)]">
      <header className="border-b border-[var(--cc-border)] bg-[var(--cc-surface)]">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <Link to="/" className="flex min-h-[44px] items-center gap-2 font-extrabold">
            <CampusCareLogoMark size={32} variant="light" />
            CampusCare
          </Link>
          <nav aria-label="Faqet publike" className="flex flex-wrap gap-1">
            <NavLink to="/njoftimet" className={link}>
              Njoftimet
            </NavLink>
            <NavLink to="/pyet" className={link}>
              Pyet
            </NavLink>
            <NavLink to="/sondazhet" className={link}>
              Sondazhet
            </NavLink>
            {isAuthenticated ? (
              <NavLink to="/dashboard" className={link}>
                Paneli
              </NavLink>
            ) : (
              <NavLink to="/login" className={link}>
                Hyr
              </NavLink>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-6">{children}</main>
    </div>
  );
}

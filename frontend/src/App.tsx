import { useLocation } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AppRoutes } from './routes/AppRoutes';
import { ThemeWelcome } from './components/theme/ThemeWelcome';
import { useTheme } from './context/ThemeContext';

export default function App() {
  const { hasPreference } = useTheme();
  const { pathname } = useLocation();
  // Public pages open straight away, without the theme question: the museum, and the
  // links students share in Viber (Njoftimet, Pyet).
  const isPublic = ['/muzeu', '/njoftimet', '/pyet'].some((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (!hasPreference && !isPublic) return <ThemeWelcome />;
  return (
    // key={pathname}: going to another page clears an earlier crash.
    <ErrorBoundary key={pathname}>
      <ScrollToTop />
      <AppRoutes />
    </ErrorBoundary>
  );
}

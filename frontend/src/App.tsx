import { useLocation } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AppRoutes } from './routes/AppRoutes';
import { ThemeWelcome } from './components/theme/ThemeWelcome';
import { useTheme } from './context/ThemeContext';

export default function App() {
  const { hasPreference } = useTheme();
  const { pathname } = useLocation();
  // The public museum opens straight away for visitors, without the theme question.
  const isMuseum = pathname === '/muzeu' || pathname.startsWith('/muzeu/');
  if (!hasPreference && !isMuseum) return <ThemeWelcome />;
  return (
    // key={pathname}: going to another page clears an earlier crash.
    <ErrorBoundary key={pathname}>
      <ScrollToTop />
      <AppRoutes />
    </ErrorBoundary>
  );
}

import { useLocation } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AppRoutes } from './routes/AppRoutes';

// No theme question at the start (A7): the theme follows the phone's setting until the
// person changes it with the theme button. Every page, including the links shared in
// Viber, opens straight away.
export default function App() {
  const { pathname } = useLocation();
  return (
    // key={pathname}: going to another page clears an earlier crash.
    <ErrorBoundary key={pathname}>
      <ScrollToTop />
      <AppRoutes />
    </ErrorBoundary>
  );
}

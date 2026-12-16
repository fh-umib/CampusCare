import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';

// The museum loads in its own chunk. On a weak connection that download can fail or hang,
// so this file stays in the main bundle and always gives the visitor a way out.

const SLOW_AFTER_MS = 10_000;
const RETRY_DELAY_MS = 1_000;

function loadMuseum() {
  return import('../pages/museum/MuseumPage');
}

// One quiet retry before we show an error: most failures are a dropped connection.
const MuseumPage = lazy(() =>
  loadMuseum().catch(
    () =>
      new Promise<Awaited<ReturnType<typeof loadMuseum>>>((resolve, reject) => {
        window.setTimeout(() => {
          loadMuseum().then(resolve, reject);
        }, RETRY_DELAY_MS);
      })
  )
);

// React keeps a failed lazy import, so a full reload is the reliable way to try again.
function reloadPage() {
  window.location.reload();
}

function MuseumMessage({ title, text, busy }: { title: string; text: string; busy?: boolean }) {
  return (
    <main
      lang="sq"
      className="flex min-h-screen items-center justify-center bg-[#f7f4ee] p-6 text-[#1d2a2e]"
      aria-busy={busy ? 'true' : undefined}
    >
      <div role={busy ? 'status' : 'alert'} className="w-full max-w-md rounded-2xl border border-[#e2dccf] bg-white p-6">
        <h1 className="text-xl font-bold">{title}</h1>
        <p className="mt-2 text-base text-[#56656a]">{text}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reloadPage}
            className="min-h-[48px] rounded-xl bg-[#1f7a5c] px-5 font-bold text-white hover:brightness-110"
          >
            Provo përsëri
          </button>
          <a href="/" className="inline-flex min-h-[48px] items-center rounded-xl border border-[#e2dccf] px-5 font-bold">
            Shko te CampusCare
          </a>
        </div>
      </div>
    </main>
  );
}

function MuseumLoading() {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), SLOW_AFTER_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  if (slow) {
    return (
      <MuseumMessage
        busy
        title="Muzeu po zgjat të hapet"
        text="Interneti duket i ngadalshëm. Mund të presësh edhe pak, ose ta provosh përsëri."
      />
    );
  }

  return (
    <p role="status" lang="sq" className="p-6">
      Po hapet muzeu…
    </p>
  );
}

type BoundaryState = { failed: boolean };

class MuseumErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <MuseumMessage
          title="Muzeu nuk u hap"
          text="Lidhja me internetin u ndërpre gjatë hapjes. Kontrollo internetin dhe provo përsëri."
        />
      );
    }
    return this.props.children;
  }
}

export function MuseumRoute() {
  return (
    <MuseumErrorBoundary>
      <Suspense fallback={<MuseumLoading />}>
        <MuseumPage />
      </Suspense>
    </MuseumErrorBoundary>
  );
}

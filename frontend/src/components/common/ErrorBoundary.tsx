import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { failed: boolean };

/**
 * Safety net for the whole app. If any page crashes while rendering, the student
 * sees a short message in Albanian and a button to reload, instead of a white page.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('CampusCare: faqja u rrëzua', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main role="alert" className="flex min-h-screen items-center justify-center p-6">
        <div className="sh-card sh-card-padding max-w-md text-center">
          <h1 className="text-xl font-semibold">Diçka nuk shkoi mirë</h1>
          <p className="mt-2 text-sm text-slate-500">
            Faqja nuk u hap si duhet. Të dhënat e tua nuk kanë humbur. Provo ta rifillosh faqen.
          </p>
          <button className="sh-primary-button mt-4" onClick={() => window.location.reload()}>
            Rifillo faqen
          </button>
        </div>
      </main>
    );
  }
}

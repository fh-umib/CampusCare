
import { PublicShell } from "../components/layout/PublicShell";
import {
  udhezuesi,
  informataPerTuKonfirmuar,
} from "../content/udhezuesi";

export default function FirstYearGuidePage() {
  return (
    <PublicShell>
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold text-[var(--cc-accent)]">
            CAMPUSCARE · UDHËZUES STUDENTOR
          </p>

          <h1 className="text-3xl font-extrabold sm:text-4xl">
            Udhëzues për studentët e vitit të parë
          </h1>

          <p className="mt-3 max-w-2xl text-base text-[var(--cc-muted)]">
            Informacionet kryesore që të ndihmojnë të orientohesh gjatë
            fillimit të studimeve.
          </p>
        </header>

        <section>
          <h2 className="mb-4 text-xl font-bold">
            Gjërat që duhet t'i dish së pari
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {udhezuesi.map((step) => (
              <article
                key={step.id}
                className="flex flex-col rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--cc-accent)] font-bold text-white dark:text-[#06261f]">
                    {step.id}
                  </span>

                  <h3 className="text-lg font-bold">
                    {step.title}
                  </h3>
                </div>

                <div className="flex-1 space-y-3 text-sm text-[var(--cc-muted)]">
                  <p>
                    <strong className="text-[var(--cc-text)]">
                      Çka bën:
                    </strong>{" "}
                    {step.what}
                  </p>

                  <p>
                    <strong className="text-[var(--cc-text)]">
                      Kur:
                    </strong>{" "}
                    {step.when}
                  </p>

                  <p>
                    <strong className="text-[var(--cc-text)]">
                      Ku shkon:
                    </strong>{" "}
                    {step.where}
                  </p>
                </div>

                <a
                  href={step.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[var(--cc-accent)] px-4 py-2.5 text-center text-sm font-semibold text-white dark:text-[#06261f] transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {step.buttonText}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5">
          <h2 className="text-lg font-bold">
            Informata për t'u konfirmuar
          </h2>

          <p className="mt-2 text-sm text-[var(--cc-muted)]">
            Disa informata ende presin konfirmim zyrtar. Nuk paraqiten si
            fakte derisa të konfirmohen.
          </p>

          <div className="mt-4 space-y-4">
            {informataPerTuKonfirmuar.map((info, index) => (
              <div
                key={index}
                className="border-t border-[var(--cc-border)] pt-3"
              >
                <p className="font-medium">
                  {info.title}
                </p>

                <p className="mt-1 text-xs font-semibold text-[var(--cc-muted)]">
                  {info.status}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-[var(--cc-muted)]">
          Udhëzuesi për studentët e vitit të parë · CampusCare
        </footer>
      </div>
    </PublicShell>
  );
}

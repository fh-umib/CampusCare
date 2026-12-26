
import {
  udhezuesi,
  informataPerTuKonfirmuar,
} from "../content/udhezuesi";

export default function FirstYearGuidePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold text-teal-700">
            CAMPUSCARE · UDHËZUES STUDENTOR
          </p>

          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Udhëzues për studentët e vitit të parë
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Informacionet kryesore që të ndihmojnë të orientohesh
            gjatë fillimit të studimeve.
          </p>
        </header>

        <section>
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            Gjërat që duhet t'i dish së pari
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {udhezuesi.map((step) => (
              <article
                key={step.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 font-bold text-teal-700">
                    {step.id}
                  </span>

                  <h3 className="text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                </div>

                <div className="space-y-3 text-sm text-slate-600">
                  <p>
                    <strong className="text-slate-800">Çka bën:</strong>{" "}
                    {step.what}
                  </p>

                  <p>
                    <strong className="text-slate-800">Kur:</strong>{" "}
                    {step.when}
                  </p>

                  <p>
                    <strong className="text-slate-800">Ku shkon:</strong>{" "}
                    {step.where}
                  </p>
                </div>

                <a
                  href={step.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  Hap linkun
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="text-lg font-bold text-slate-900">
            Informata për t'u konfirmuar
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            Disa informata ende presin konfirmim zyrtar.
          </p>

          <div className="mt-4 space-y-4">
            {informataPerTuKonfirmuar.map((info, index) => (
              <div
                key={index}
                className="border-t border-amber-200 pt-3"
              >
                <p className="font-medium text-slate-800">
                  {info.title}
                </p>

                <p className="mt-1 text-xs font-semibold text-amber-800">
                  {info.status}
                </p>

                <a
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-teal-700 underline"
                >
                  Shiko faqen zyrtare
                </a>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-8 text-center text-sm text-slate-500">
          Udhëzuesi për studentët e vitit të parë · CampusCare
        </footer>
      </div>
    </main>
  );
}

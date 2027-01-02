import { useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { clearStoredToken, getApiErrorCode, getApiErrorMessage } from '../services/apiClient';
import { privacyService } from '../services/privacyService';

/** What we keep about a person, a download of it, and account deletion (Tringa). */

const KEPT: { title: string; text: string }[] = [
  { title: 'Llogaria dhe profili', text: 'Emri, emaili, fjalëkalimi i koduar, viti, drejtimi, lëndët dhe aftësitë që i ke shtuar, dhe rolet që i ke, p.sh. përfaqësues.' },
  { title: 'Stresi dhe disponimi', text: 'Çka ke shënuar vetë te “Si ndihesh” dhe te stresi.' },
  { title: 'Ndihma', text: 'Kërkesat për ndihmë dhe biseda me mentorin.' },
  { title: 'Ndihmësi AI', text: 'Bisedat e tua. Pyetjet i merr edhe OpenAI, që të përgjigjet.' },
  { title: 'Ekipet dhe sendet', text: 'Ngjarjet, ekipet, mesazhet në ekip, dhe sendet e humbura ose të gjetura që i ke lajmëruar.' },
  { title: 'Veprimet', text: 'Kur je kyçur dhe çka ke ndryshuar, me adresën IP kur e kemi.' }
];

const card = 'rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-5';

function saveFile(data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'campuscare-te-dhenat-e-mia.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function DownloadCard() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function download() {
    setBusy(true);
    setMessage('');
    setError('');
    try {
      saveFile(await privacyService.exportMine());
      setMessage('Skedari u shkarkua. Ruaje vetëm te pajisja jote, sepse ka edhe gjëra private.');
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={card} aria-labelledby="download-title">
      <h2 id="download-title" className="text-lg font-bold">Shkarko të dhënat e mia</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--cc-muted)]">Merr një skedar me krejt çka kemi për ty. Emrat e të tjerëve nuk janë brenda.</p>
      <button type="button" className="btn-secondary mt-4 min-h-[44px]" onClick={download} disabled={busy}>
        {busy ? 'Po përgatitet…' : 'Shkarko skedarin'}
      </button>
      <p role="status" className="mt-2 text-sm">{message}</p>
      {error ? <p role="alert" className="mt-2 text-sm font-semibold text-[var(--cc-error-text,#b91c1c)]">{error}</p> : null}
    </section>
  );
}

function deletionError(err: unknown) {
  return getApiErrorCode(err) === 'WRONG_PASSWORD' ? 'Fjalëkalimi nuk është i saktë. Llogaria nuk u fshi.' : getApiErrorMessage(err);
}

function DeleteCard({ onDeleted }: { onDeleted: () => void }) {
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  function close() {
    setOpen(false);
    setPassword('');
    setError('');
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await privacyService.deleteAccount(password);
      onDeleted();
    } catch (err) {
      setError(deletionError(err));
      setBusy(false);
    }
  }

  return (
    <section className={card} aria-labelledby="delete-title">
      <h2 id="delete-title" className="text-lg font-bold">Fshije llogarinë</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-[var(--cc-muted)]">
        <li>Fshihen profili, kërkesat për ndihmë, bisedat, mesazhet në ekipe dhe gjërat tjera që i ke shkruar.</li>
        <li>Nëse e udhëheq një ekip, e merr anëtari më i vjetër. Emri, përshkrimi, qëllimi dhe shënimi i ekipit mbeten, edhe nëse i ke shkruar ti. Nëse je vetëm, ekipi fshihet.</li>
        <li>Çka i ke shkruar ndihmësit AI ka shkuar te OpenAI. Atë nuk mund ta fshijmë ne prej andej.</li>
        <li><strong className="text-[var(--cc-text)]">Nuk kthehet mbrapsht.</strong> Nëse i do të dhënat, shkarkoji më parë.</li>
      </ul>
      {open ? (
        <form className="mt-4 max-w-sm" onSubmit={submit}>
          <label className="block text-sm font-semibold" htmlFor="delete-password">Shkruaje fjalëkalimin për ta vërtetuar</label>
          <input id="delete-password" className="input mt-1 w-full" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required autoFocus />
          {error ? <p role="alert" className="mt-2 text-sm font-semibold text-[var(--cc-error-text,#b91c1c)]">{error}</p> : null}
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="submit" className="btn-danger min-h-[44px]" disabled={busy || !password}>{busy ? 'Po fshihet…' : 'Fshije përgjithmonë'}</button>
            <button type="button" className="btn-secondary min-h-[44px]" onClick={close} disabled={busy}>Jo, mbaje</button>
          </div>
        </form>
      ) : (
        <button type="button" className="btn-danger mt-4 min-h-[44px]" onClick={() => setOpen(true)}>Fshije llogarinë</button>
      )}
    </section>
  );
}

export default function PrivacyPage() {
  const { user, logout } = useAuth();
  const [deleted, setDeleted] = useState(false);

  if (deleted) {
    return (
      <section className={`${card} mx-auto max-w-xl`} role="status">
        <h1 className="text-xl font-bold">Llogaria u fshi</h1>
        <p className="mt-2 text-sm leading-6 text-[var(--cc-muted)]">Të dhënat e tua nuk janë më në CampusCare. Me të njëjtin email mund të hapësh llogari të re kur të duash.</p>
        <button type="button" className="btn-primary mt-4 min-h-[44px]" onClick={logout}>Në rregull</button>
      </section>
    );
  }

  return (
    <div className="mx-auto grid max-w-3xl gap-4 text-[var(--cc-text)]">
      <header>
        <h1 className="text-2xl font-bold">Të dhënat e mia</h1>
        <p className="mt-2 text-sm leading-6 text-[var(--cc-muted)]">Çka ruajmë për ty, dhe si i merr ose i fshin.</p>
      </header>
      <section className={card} aria-labelledby="kept-title">
        <h2 id="kept-title" className="text-lg font-bold">Çka ruajmë</h2>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {KEPT.map(({ title, text }) => (
            <div key={title}>
              <dt className="text-sm font-bold">{title}</dt>
              <dd className="mt-0.5 text-sm leading-6 text-[var(--cc-muted)]">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <DownloadCard />
      {user?.role === 'student' ? (
        // The token of a deleted account is useless, so it goes at once; the rest of the session ends on "Në rregull".
        <DeleteCard onDeleted={() => { clearStoredToken(); setDeleted(true); }} />
      ) : (
        <section className={card}>
          <h2 className="text-lg font-bold">Fshirja e llogarisë</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--cc-muted)]">Llogarinë e mentorit ose të administratorit e fshin administratori, sepse të tjerët varen prej saj.</p>
        </section>
      )}
    </div>
  );
}

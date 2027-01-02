import { useEffect } from 'react';
import { PublicShell } from '../components/layout/PublicShell';
import { clubs, CLUBS_CHECKED_ON, JOINING, TIMETABLE, type ClubMeeting } from '../content/clubs';

/** The clubs of FIMK: what each one does, who can join and when it meets. Open without an account. */

function Meeting({ meeting }: { meeting: ClubMeeting }) {
  const place = [meeting.online ? 'online' : null, meeting.room].filter(Boolean).join(', ');
  return (
    <li className="text-base font-semibold">
      {meeting.day}, {meeting.time}{place ? ` (${place})` : ''}
    </li>
  );
}

export default function ClubsPage() {
  useEffect(() => {
    document.title = 'Klubet · CampusCare';
  }, []);

  return (
    <PublicShell>
      <h1 className="text-3xl font-extrabold">Klubet e FIMK-së</h1>
      <p className="mt-2 text-base text-[var(--cc-muted)]">
        Katër klube të themeluara në vitin 2019, ku studentët njihen mes vete dhe fitojnë përvojë praktike përtej ligjëratave.
      </p>

      <section aria-labelledby="clubs-join" className="mt-6 rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-4">
        <h2 id="clubs-join" className="text-lg font-bold">Si bëhesh anëtar?</h2>
        <p className="mt-2 text-sm">{JOINING.who}</p>
        <p className="mt-2 text-sm">{JOINING.how}</p>
        <p className="mt-2 text-sm font-bold">{JOINING.now}</p>
      </section>

      <p className="mt-4 rounded-xl border border-[var(--cc-border)] p-3 text-sm">{TIMETABLE.note}</p>

      <ul className="mt-4 space-y-4">
        {clubs.map((club) => (
          <li key={club.id} className="rounded-2xl border border-[var(--cc-border)] bg-[var(--cc-surface)] p-4">
            <h2 className="text-xl font-extrabold">{club.name}</h2>
            <p className="mt-2 text-sm">{club.about}</p>
            <h3 className="mt-3 text-sm font-bold">Me çka punon</h3>
            <ul className="mt-1 flex flex-wrap gap-2">
              {club.learn.map((tool) => (
                <li key={tool} className="rounded-lg border border-[var(--cc-border)] px-2 py-0.5 text-sm font-semibold">{tool}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm">{club.next}</p>
            <h3 className="mt-3 text-sm font-bold">{TIMETABLE.label}</h3>
            <ul className="mt-1">
              {club.meetings.map((meeting) => <Meeting key={`${meeting.day} ${meeting.time}`} meeting={meeting} />)}
            </ul>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xs text-[var(--cc-muted)]">Burimi: udhëheqja e klubeve, {CLUBS_CHECKED_ON}.</p>
    </PublicShell>
  );
}

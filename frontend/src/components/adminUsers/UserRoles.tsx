import { useEffect, useState, type FormEvent } from 'react';
import { adminUsersService, type RoleAssignment, type RoleScope } from '../../services/adminUsersService';
import { getApiErrorCode, getApiErrorMessage } from '../../services/apiClient';
import { catalogService, type Faculty, type Program, type ProgramCourse } from '../../services/catalogService';
import type { AssignedRole, UserRole } from '../../types/roles';

/** Admin gives and takes back the extra roles of one person. The server checks every rule again. */

const ROLE_NAMES: Record<AssignedRole, string> = { perfaqesues: 'Përfaqësues', moderator: 'Moderator', staf: 'Staf' };
const SCOPE_NAMES: Record<RoleScope, string> = { faculty: 'Fakulteti', program: 'Programi', course: 'Lënda' };
const ERRORS: Record<string, string> = {
  ROLE_ALREADY_GIVEN: 'Ky person e ka tashmë këtë rol aty.',
  ROLE_ACCOUNT_INVALID: 'Përfaqësues mund të jetë vetëm një student.',
  ROLE_NOT_FOUND: 'Ky rol ka mbaruar tashmë.'
};
const field = 'mt-1 min-h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900';
const label = 'block text-xs font-semibold text-slate-600';
const quiet = 'min-h-11 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40';

const errorText = (err: unknown) => ERRORS[getApiErrorCode(err) ?? ''] ?? getApiErrorMessage(err);

function day(value: string) {
  const date = new Date(value);
  return [date.getDate(), date.getMonth() + 1].map((part) => String(part).padStart(2, '0')).join('.') + `.${date.getFullYear()}`;
}

function today() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function period(role: RoleAssignment) {
  if (!role.active && new Date(role.startsAt) > new Date()) return `Fillon më ${day(role.startsAt)}`;
  if (!role.active) return `Mbaroi më ${day(role.endsAt ?? role.startsAt)}`;
  return role.endsAt ? `Deri më ${day(role.endsAt)}` : 'Pa afat';
}

/** A list for the form. Starts again when `id` changes. */
function useList<T>(id: string, load: (id: string, signal: AbortSignal) => Promise<T[]>, onError: (message: string) => void) {
  const [items, setItems] = useState<T[]>([]);
  useEffect(() => {
    setItems([]);
    if (!id) return;
    const controller = new AbortController();
    load(id, controller.signal)
      .then((list) => { if (!controller.signal.aborted) setItems(list); })
      .catch((err) => { if (!controller.signal.aborted) onError(getApiErrorMessage(err)); });
    return () => controller.abort();
    // `load` and `onError` never change what is read, only `id` does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  return items;
}

function GiveRole({ userId, accountRole, onDone, onCancel }: { userId: string; accountRole: UserRole; onDone: () => void; onCancel: () => void }) {
  const [role, setRole] = useState<AssignedRole>(accountRole === 'student' ? 'perfaqesues' : 'staf');
  const [chosenScope, setChosenScope] = useState<RoleScope>('program');
  const [facultyId, setFacultyId] = useState('');
  const [programId, setProgramId] = useState('');
  const [courseId, setCourseId] = useState('');
  const [endsOn, setEndsOn] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // A moderator is always for one course.
  const scope = role === 'moderator' ? 'course' : chosenScope;
  const faculties = useList<Faculty>('all', (_id, signal) => catalogService.faculties(signal), setError);
  const programs = useList<Program>(scope === 'faculty' ? '' : facultyId, catalogService.programs, setError);
  const courses = useList<ProgramCourse>(scope === 'course' ? programId : '', catalogService.courses, setError);
  const scopeId = { faculty: facultyId, program: programId, course: courseId }[scope];

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      // The role lasts until the end of the chosen day, in the time of this device.
      await adminUsersService.grantRole(userId, { role, scope, scopeId, endsAt: endsOn ? new Date(`${endsOn}T23:59:59`).toISOString() : null });
      onDone();
    } catch (err) {
      setError(errorText(err));
      setSaving(false);
    }
  }

  return (
    <form className="mt-3 space-y-3" onSubmit={submit} onChange={() => setError('')}>
      <label className={label}>
        Roli
        <select className={field} value={role} onChange={(event) => setRole(event.target.value as AssignedRole)}>
          {(Object.keys(ROLE_NAMES) as AssignedRole[]).map((value) => (
            <option key={value} value={value} disabled={value === 'perfaqesues' && accountRole !== 'student'}>{ROLE_NAMES[value]}</option>
          ))}
        </select>
      </label>
      {role === 'moderator' ? (
        <p className="text-xs leading-5 text-slate-500">Moderatori është gjithmonë për një lëndë.</p>
      ) : (
        <label className={label}>
          Për çka vlen
          <select className={field} value={scope} onChange={(event) => setChosenScope(event.target.value as RoleScope)}>
            <option value="faculty">Krejt fakultetin</option>
            <option value="program">Një program</option>
            <option value="course">Një lëndë</option>
          </select>
        </label>
      )}
      <label className={label}>
        Fakulteti
        <select className={field} value={facultyId} required onChange={(event) => { setFacultyId(event.target.value); setProgramId(''); setCourseId(''); }}>
          <option value="">Zgjidh</option>
          {faculties.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
      </label>
      {scope !== 'faculty' ? (
        <label className={label}>
          Programi
          <select className={field} value={programId} required disabled={!programs.length} onChange={(event) => { setProgramId(event.target.value); setCourseId(''); }}>
            <option value="">Zgjidh</option>
            {programs.map((item) => <option key={item.id} value={item.id}>{`${item.name}, ${item.level}, plani ${item.studyPlan}`}</option>)}
          </select>
        </label>
      ) : null}
      {scope === 'course' ? (
        <label className={label}>
          Lënda
          <select className={field} value={courseId} required disabled={!courses.length} onChange={(event) => setCourseId(event.target.value)}>
            <option value="">Zgjidh</option>
            {courses.map((item) => <option key={item.id} value={item.id}>{`${item.name} (semestri ${item.studySemester})`}</option>)}
          </select>
        </label>
      ) : null}
      <label className={label}>
        Deri më (nëse ka afat)
        <input className={field} type="date" min={today()} value={endsOn} onChange={(event) => setEndsOn(event.target.value)} />
      </label>
      {error ? <p role="alert" className="text-xs text-red-700">{error}</p> : null}
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="min-h-11 rounded-xl bg-teal-700 px-3 py-2 text-sm font-bold text-white disabled:opacity-40" disabled={saving || !scopeId}>{saving ? 'Po ruhet…' : 'Jepe rolin'}</button>
        <button type="button" className={quiet} onClick={onCancel} disabled={saving}>Anulo</button>
      </div>
    </form>
  );
}

function RoleRow({ userId, item, onDone }: { userId: string; item: RoleAssignment; onDone: () => void }) {
  const [asking, setAsking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  // Ended roles stay as history. A role that has not started yet can still be stopped.
  const canEnd = item.active || new Date(item.startsAt) > new Date();

  async function revoke() {
    setSaving(true);
    setError('');
    try {
      await adminUsersService.revokeRole(userId, item.id);
      onDone();
    } catch (err) {
      setError(errorText(err));
      setSaving(false);
    }
  }

  return (
    <li className="rounded-xl border border-slate-200 p-3 text-xs leading-5">
      <p className={`font-bold ${item.active ? 'text-slate-900' : 'text-slate-500'}`}>{ROLE_NAMES[item.role]}</p>
      <p className="text-slate-600">{`${SCOPE_NAMES[item.scope]}: ${item.scopeName}`}</p>
      <p className="text-slate-500">{period(item)}{item.grantedByName ? `, e dha ${item.grantedByName}` : ''}</p>
      {canEnd && !asking ? <button type="button" className={`${quiet} mt-2`} onClick={() => setAsking(true)}>Merre rolin</button> : null}
      {asking ? (
        <div className="mt-2">
          <p className="font-semibold text-slate-700">A ta marrim këtë rol? Ndalet menjëherë.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className="min-h-11 rounded-xl bg-red-700 px-3 py-2 text-sm font-bold text-white disabled:opacity-40" onClick={() => void revoke()} disabled={saving}>{saving ? 'Po ruhet…' : 'Po, merre'}</button>
            <button type="button" className={quiet} onClick={() => setAsking(false)} disabled={saving}>Jo, lëre</button>
          </div>
        </div>
      ) : null}
      {error ? <p role="alert" className="mt-2 text-red-700">{error}</p> : null}
    </li>
  );
}

export default function UserRoles({ userId, accountRole }: { userId: string; accountRole: UserRole }) {
  const [roles, setRoles] = useState<RoleAssignment[] | null>(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [adding, setAdding] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setError('');
    adminUsersService
      .roles(userId, controller.signal)
      .then((list) => { if (!controller.signal.aborted) setRoles(list); })
      .catch((err) => { if (!controller.signal.aborted) setError(getApiErrorMessage(err)); });
    return () => controller.abort();
  }, [userId, attempt]);

  function done(text: string) {
    setMessage(text);
    setAdding(false);
    setAttempt((n) => n + 1);
  }

  return (
    <section className="mt-5 border-t border-slate-100 pt-4" aria-labelledby="extra-roles">
      <h3 id="extra-roles" className="text-sm font-bold text-slate-900">Rolet shtesë</h3>
      {error ? (
        <p role="alert" className="mt-2 text-xs text-red-700">
          {error} <button type="button" className="font-semibold underline" onClick={() => setAttempt((n) => n + 1)}>Provo prapë</button>
        </p>
      ) : roles === null ? (
        <p role="status" className="mt-2 text-xs text-slate-500">Po ngarkohen…</p>
      ) : roles.length ? (
        <ul className="mt-3 space-y-2">
          {roles.map((item) => <RoleRow key={`${item.id}-${item.endsAt ?? ''}`} userId={userId} item={item} onDone={() => done('Roli u mor.')} />)}
        </ul>
      ) : (
        <p className="mt-2 text-xs leading-5 text-slate-500">Ky person nuk ka role shtesë.</p>
      )}
      <p role="status" className="mt-2 text-xs font-semibold text-teal-800">{message}</p>
      {adding ? (
        <GiveRole userId={userId} accountRole={accountRole} onDone={() => done('Roli u dha.')} onCancel={() => setAdding(false)} />
      ) : (
        <button type="button" className={`${quiet} mt-2`} onClick={() => { setMessage(''); setAdding(true); }}>Jep rol</button>
      )}
    </section>
  );
}

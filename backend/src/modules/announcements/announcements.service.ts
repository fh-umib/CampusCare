import type { PublicUser } from '../../types/user.js';
import { AppError } from '../../utils/httpError.js';
import { optionalString, requireCurrentUser, requireEnum, requireObject, requireString, requireUuid } from '../../utils/moduleValidation.js';
import { announcementsRepository, type AnnouncementKind, type AnnouncementRow, type ChangeableField, type PreviousValues } from './announcements.repository.js';

/**
 * T4: Njoftimet.
 *
 * The response follows the page Anila built for A3 (`frontend/src/types/announcement.ts`):
 * status is active | changed | cancelled | expired, and `details` / `previous` hold the
 * time and room as text. The raw fields from the T4 plan (kind, startsAt, deadlineAt,
 * sourceUrl, postedAs, changes) are there too. No user ID and no e-mail, ever.
 */

const kinds = ['ligjerate', 'provim', 'afat', 'salle', 'tjeter'] as const satisfies readonly AnnouncementKind[];
const changeable: ChangeableField[] = ['startsAt', 'room', 'deadlineAt'];
const TIME_ZONE = 'Europe/Belgrade';
const POSTED_AS = { admin: 'Admin i CampusCare', mentor: 'Mentor i CampusCare' } as const;
export const GENERAL_COURSE = 'Të gjitha lëndët';

const iso = (value: Date | string | null | undefined) => (value ? new Date(value).toISOString() : null);

/** The calendar day in Kosovo time, as "2027-01-19". UTC would move a midnight date one day back. */
export function localDay(value: Date | string) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(value));
}

/** "19.01.2027" at midnight or 23:59 (a whole day), otherwise "22.01.2027, 12:00", in Kosovo time. */
export function formatWhen(value: Date | string | null | undefined) {
  if (!value) return undefined;
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TIME_ZONE, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date(value)).map((part) => [part.type, part.value]));
  const date = `${parts.day}.${parts.month}.${parts.year}`;
  const wholeDay = (parts.hour === '00' && parts.minute === '00') || (parts.hour === '23' && parts.minute === '59');
  return wholeDay ? date : `${date}, ${parts.hour}:${parts.minute}`;
}

function describeWhen(startsAt: Date | string | null | undefined, deadlineAt: Date | string | null | undefined) {
  const start = formatWhen(startsAt), end = formatWhen(deadlineAt);
  if (start && end) return `${start} – ${end}`;
  if (end) return `deri më ${end}`;
  return start;
}

export function statusOf(row: Pick<AnnouncementRow, 'cancelled_at' | 'previous' | 'starts_at' | 'deadline_at'>, now = new Date()) {
  if (row.cancelled_at) return 'cancelled' as const;
  const endsAt = row.deadline_at ?? row.starts_at;
  // An announcement stays current for the whole of its last day: "the timetable is published on 18.01"
  // must not read "expired" at 00:01 that day, and a lecture at 12:00 must not expire at 12:01.
  if (endsAt && localDay(now) > localDay(endsAt)) return 'expired' as const;
  if (row.previous && Object.keys(row.previous).length) return 'changed' as const;
  return 'active' as const;
}

export function presentAnnouncement(row: AnnouncementRow, now = new Date()) {
  const previous = row.previous ?? null;
  const hasPrevious = Boolean(previous && Object.keys(previous).length);
  const before = (field: ChangeableField, current: Date | string | null) => (previous && field in previous ? previous[field] ?? null : current);
  const details = { when: describeWhen(row.starts_at, row.deadline_at), room: row.room ?? undefined };
  const previousDetails = hasPrevious
    ? {
        ...('startsAt' in previous! || 'deadlineAt' in previous! ? { when: describeWhen(before('startsAt', row.starts_at), before('deadlineAt', row.deadline_at)) } : {}),
        ...('room' in previous! ? { room: previous!.room ?? undefined } : {})
      }
    : undefined;
  const endsAt = row.deadline_at ?? row.starts_at;
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    course: row.course ?? GENERAL_COURSE,
    kind: row.kind,
    status: statusOf(row, now),
    details,
    previous: previousDetails,
    changes: hasPrevious ? previous : null,
    startsAt: iso(row.starts_at),
    room: row.room,
    deadlineAt: iso(row.deadline_at),
    validUntil: endsAt ? localDay(endsAt) : undefined,
    authorRole: row.posted_role,
    postedAs: POSTED_AS[row.posted_role],
    sourceUrl: row.source_url,
    publishedAt: iso(row.created_at)!,
    updatedAt: iso(row.updated_at) ?? undefined,
    cancelledAt: iso(row.cancelled_at)
  };
}

function optionalDate(value: unknown, field: string) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/.test(value) || Number.isNaN(Date.parse(value))) {
    throw new AppError(400, `${field} must be a date and time with a time zone, for example 2027-01-22T12:00:00+01:00.`);
  }
  return new Date(value).toISOString();
}

function optionalHttpsUrl(value: unknown) {
  const text = optionalString(value, 'sourceUrl', 500);
  if (!text) return null;
  try {
    if (new URL(text).protocol === 'https:') return text;
  } catch {
    // fall through to the same message
  }
  throw new AppError(400, 'sourceUrl must start with https://');
}

function staff(user?: PublicUser) {
  const current = requireCurrentUser(user);
  if (current.role !== 'mentor' && current.role !== 'admin') throw new AppError(403, 'Only mentors and admins can post announcements.', [], 'ANNOUNCEMENTS_FORBIDDEN');
  return current as PublicUser & { role: 'mentor' | 'admin' };
}

async function editable(id: string, user?: PublicUser) {
  const current = staff(user);
  requireUuid(id);
  const row = await announcementsRepository.find(id);
  if (!row) throw new AppError(404, 'Announcement not found.', [], 'ANNOUNCEMENT_NOT_FOUND');
  if (current.role !== 'admin' && row.posted_by !== current.id) throw new AppError(403, 'Only the person who posted it, or an admin, can change this announcement.', [], 'ANNOUNCEMENTS_FORBIDDEN');
  return row;
}

const queryText = (value: unknown, max: number) => (typeof value === 'string' && value.trim() ? value.trim().slice(0, max) : null);

export const announcementsService = {
  list: async (query: Record<string, unknown>) => (await announcementsRepository.list({ q: queryText(query.q, 100), course: queryText(query.course, 100) })).map((row) => presentAnnouncement(row)),

  get: async (id: string) => {
    requireUuid(id);
    const row = await announcementsRepository.find(id);
    if (!row) throw new AppError(404, 'Announcement not found.', [], 'ANNOUNCEMENT_NOT_FOUND');
    return presentAnnouncement(row);
  },

  create: async (payload: unknown, user?: PublicUser) => {
    const current = staff(user);
    const data = requireObject(payload);
    const row = await announcementsRepository.create({
      title: requireString(data.title, 'title', 150),
      body: requireString(data.body, 'body', 2000),
      course: optionalString(data.course, 'course', 100),
      kind: data.kind === undefined ? 'tjeter' : requireEnum(data.kind, kinds, 'kind'),
      startsAt: optionalDate(data.startsAt, 'startsAt'),
      room: optionalString(data.room, 'room', 50),
      deadlineAt: optionalDate(data.deadlineAt, 'deadlineAt'),
      sourceUrl: optionalHttpsUrl(data.sourceUrl),
      postedBy: current.id,
      postedRole: current.role
    });
    return presentAnnouncement(row);
  },

  /** Changes time, room or deadline. `previous` keeps the first value of each field that changed. */
  update: async (id: string, payload: unknown, user?: PublicUser) => {
    const row = await editable(id, user);
    if (row.cancelled_at) throw new AppError(409, 'A cancelled announcement cannot be changed.', [], 'ANNOUNCEMENT_CANCELLED');
    const data = requireObject(payload);
    const current: Record<ChangeableField, string | null> = { startsAt: iso(row.starts_at), room: row.room, deadlineAt: iso(row.deadline_at) };
    const next = { ...current };
    if ('startsAt' in data) next.startsAt = optionalDate(data.startsAt, 'startsAt');
    if ('room' in data) next.room = optionalString(data.room, 'room', 50);
    if ('deadlineAt' in data) next.deadlineAt = optionalDate(data.deadlineAt, 'deadlineAt');
    const previous: PreviousValues = { ...(row.previous ?? {}) };
    for (const field of changeable) {
      if (next[field] === current[field]) continue;
      if (!(field in previous)) previous[field] = current[field];
      if (previous[field] === next[field]) delete previous[field];
    }
    const updated = await announcementsRepository.update(row.id, { ...next, previous: Object.keys(previous).length ? previous : null });
    if (!updated) throw new AppError(409, 'A cancelled announcement cannot be changed.', [], 'ANNOUNCEMENT_CANCELLED');
    return presentAnnouncement(updated);
  },

  cancel: async (id: string, user?: PublicUser) => {
    const row = await editable(id, user);
    const cancelled = await announcementsRepository.cancel(row.id);
    return presentAnnouncement(cancelled!);
  }
};

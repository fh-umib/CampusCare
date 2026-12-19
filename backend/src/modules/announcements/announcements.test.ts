import assert from 'node:assert/strict';
import test from 'node:test';
import { announcementsRoutes } from './announcements.routes.js';
import { announcementsRepository, type AnnouncementRow } from './announcements.repository.js';
import { announcementsService, formatWhen, localDay, presentAnnouncement, statusOf } from './announcements.service.js';
import { authenticate } from '../../middleware/authenticate.js';
import type { PublicUser } from '../../types/user.js';

const person = (role: PublicUser['role'], n: number): PublicUser => ({ id: `10000000-0000-4000-8000-00000000020${n}`, role, fullName: `Real ${role}`, email: `${role}${n}@example.com`, createdAt: new Date(), updatedAt: new Date() });
const student = person('student', 1), mentor = person('mentor', 2), otherMentor = person('mentor', 3), admin = person('admin', 4);
const NOW = new Date('2027-01-10T10:00:00Z');

const row = (over: Partial<AnnouncementRow> = {}): AnnouncementRow => ({
  id: 'a0000000-0000-4000-8000-0000000000aa', title: 'Konsultimet', body: 'Teksti', course: 'Bazat e të dhënave', kind: 'ligjerate',
  starts_at: new Date('2027-01-22T09:00:00Z'), room: 'S105', deadline_at: null, source_url: null, posted_by: mentor.id, posted_role: 'mentor',
  previous: null, cancelled_at: null, created_at: new Date('2027-01-01T08:00:00Z'), updated_at: new Date('2027-01-01T08:00:00Z'), ...over
});

function patch(values: Record<string, unknown>) {
  const record = announcementsRepository as unknown as Record<string, unknown>;
  const originals = Object.fromEntries(Object.keys(values).map((key) => [key, record[key]]));
  Object.assign(record, values);
  return () => Object.assign(record, originals);
}

test('reading needs no account, writing does', () => {
  const layers = (announcementsRoutes as unknown as { stack: Array<{ route: { path: string; methods: Record<string, boolean>; stack: Array<{ handle: unknown }> } }> }).stack;
  const needsLogin = (method: string, path: string) => layers.find((layer) => layer.route.path === path && layer.route.methods[method])!.route.stack.some((s) => s.handle === authenticate);
  assert.equal(needsLogin('get', '/'), false);
  assert.equal(needsLogin('get', '/:id'), false);
  assert.equal(needsLogin('post', '/'), true);
  assert.equal(needsLogin('patch', '/:id'), true);
  assert.equal(needsLogin('post', '/:id/cancel'), true);
});

test('the list has no user ID and no e-mail, newest first as the repository returns it', async () => {
  const restore = patch({ list: async () => [row({ id: 'a2' }), row({ id: 'a1' })] });
  try {
    const list = await announcementsService.list({});
    assert.deepEqual(list.map((item) => item.id), ['a2', 'a1']);
    const text = JSON.stringify(list);
    assert.equal(text.includes(mentor.id), false);
    assert.equal(text.includes('@'), false);
    assert.equal(list[0].postedAs, 'Mentor i CampusCare');
  } finally {
    restore();
  }
});

test('a student cannot post', async () => {
  await assert.rejects(announcementsService.create({ title: 'x', body: 'y' }, student), /mentors and admins/);
});

test('sourceUrl accepts only https://', async () => {
  let saved: Record<string, unknown> | undefined;
  const restore = patch({ create: async (input: Record<string, unknown>) => { saved = input; return row({ source_url: String(input.sourceUrl) }); } });
  try {
    await assert.rejects(announcementsService.create({ title: 'x', body: 'y', sourceUrl: 'http://umib.net' }, mentor), /https/);
    await assert.rejects(announcementsService.create({ title: 'x', body: 'y', sourceUrl: 'javascript:alert(1)' }, mentor), /https/);
    await announcementsService.create({ title: 'x', body: 'y', sourceUrl: 'https://umib.net/kalendari.pdf' }, mentor);
    assert.equal(saved?.sourceUrl, 'https://umib.net/kalendari.pdf');
    assert.equal(saved?.postedRole, 'mentor');
  } finally {
    restore();
  }
});

test('a change fills previous with only the fields that changed, and keeps the first value', async () => {
  let stored = row();
  const restore = patch({
    find: async () => stored,
    update: async (_id: string, values: { startsAt: string | null; room: string | null; deadlineAt: string | null; previous: AnnouncementRow['previous'] }) => {
      stored = { ...stored, starts_at: values.startsAt ? new Date(values.startsAt) : null, room: values.room, deadline_at: values.deadlineAt ? new Date(values.deadlineAt) : null, previous: values.previous };
      return stored;
    }
  });
  try {
    const first = await announcementsService.update(stored.id, { room: 'S201' }, mentor);
    assert.deepEqual(first.changes, { room: 'S105' });
    assert.equal(first.status, 'changed');
    assert.deepEqual(first.previous, { room: 'S105' });
    const second = await announcementsService.update(stored.id, { room: 'S301', startsAt: '2027-01-22T12:00:00+01:00' }, mentor);
    assert.deepEqual(second.changes, { room: 'S105', startsAt: '2027-01-22T09:00:00.000Z' });
    assert.equal(second.details.when, '22.01.2027, 12:00');
    assert.equal(second.previous?.when, '22.01.2027, 10:00');
    await assert.rejects(announcementsService.update(stored.id, { room: 'X' }, otherMentor), /posted it/);
    await assert.rejects(announcementsService.update(stored.id, { room: 'X' }, student), /mentors and admins/);
    const byAdmin = await announcementsService.update(stored.id, { room: 'S105' }, admin);
    assert.deepEqual(byAdmin.changes, { startsAt: '2027-01-22T09:00:00.000Z' }, 'moving the room back removes it from previous');
  } finally {
    restore();
  }
});

test('cancelling keeps the announcement in the list as cancelled', async () => {
  const restore = patch({ find: async () => row(), cancel: async () => row({ cancelled_at: new Date() }) });
  try {
    const cancelled = await announcementsService.cancel(row().id, mentor);
    assert.equal(cancelled.status, 'cancelled');
    await assert.rejects(announcementsService.cancel(row().id, otherMentor), /posted it/);
  } finally {
    restore();
  }
});

test('expired is computed from the time, not stored', () => {
  assert.equal(statusOf(row({ starts_at: new Date('2027-01-05T09:00:00Z') }), NOW), 'expired');
  assert.equal(statusOf(row({ starts_at: new Date('2027-01-05T09:00:00Z'), deadline_at: new Date('2027-01-20T09:00:00Z') }), NOW), 'active');
  assert.equal(statusOf(row({ previous: { room: 'S105' } }), NOW), 'changed');
  assert.equal(statusOf(row({ cancelled_at: new Date(), previous: { room: 'S105' } }), NOW), 'cancelled');
  assert.equal(presentAnnouncement(row({ course: null }), NOW).course, 'Të gjitha lëndët');
});

test('dates are shown in Kosovo time', () => {
  assert.equal(formatWhen('2027-01-18T23:00:00Z'), '19.01.2027');
  assert.equal(formatWhen('2027-04-20T10:30:00Z'), '20.04.2027, 12:30');
  assert.equal(formatWhen('2027-01-30T22:59:00Z'), '30.01.2027', 'a deadline at 23:59 is a whole day');
});

test('search and course filters reach the repository, trimmed', async () => {
  let received: Record<string, unknown> | undefined;
  const restore = patch({ list: async (filter: Record<string, unknown>) => { received = filter; return []; } });
  try {
    await announcementsService.list({ q: '  pergjigje ', course: '' });
    assert.deepEqual(received, { q: 'pergjigje', course: null });
  } finally {
    restore();
  }
});

test('an announcement stays current for the whole of its last day, in Kosovo time', () => {
  const wholeDay = row({ starts_at: new Date('2027-01-18T00:00:00+01:00') });
  assert.equal(statusOf(wholeDay, new Date('2027-01-18T12:00:00+01:00')), 'active');
  assert.equal(statusOf(wholeDay, new Date('2027-01-18T23:59:00+01:00')), 'active');
  assert.equal(statusOf(wholeDay, new Date('2027-01-19T00:01:00+01:00')), 'expired');
  const lecture = row({ starts_at: new Date('2027-01-22T12:00:00+01:00') });
  assert.equal(statusOf(lecture, new Date('2027-01-22T12:30:00+01:00')), 'active');
});

test('validUntil is the local day, not the UTC day', () => {
  assert.equal(localDay(new Date('2027-01-19T00:00:00+01:00')), '2027-01-19');
  assert.equal(presentAnnouncement(row({ starts_at: new Date('2027-01-19T00:00:00+01:00') }), NOW).validUntil, '2027-01-19');
});

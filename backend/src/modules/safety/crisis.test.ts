import assert from 'node:assert/strict';
import test from 'node:test';
import { isCrisis, normalizeForCrisis } from './crisis.js';
import { aiService } from '../ai/ai.service.js';
import { aiRepository } from '../ai/ai.repository.js';
import { safetyResponse } from '../ai/ai.safety.js';
import type { AiProvider } from '../ai/ai.types.js';
import type { PublicUser } from '../../types/user.js';
import { helpRequestService } from '../../services/helpRequest.service.js';
import { helpRequestRepository } from '../../repositories/helpRequest.repository.js';
import { notificationService } from '../../services/notification.service.js';
import { supportService } from '../support/support.service.js';
import { supportRepository } from '../support/support.repository.js';

test('normalizes ë, ç, capitals and punctuation', () => {
  assert.equal(normalizeForCrisis('Çka DUA të VDES!!!'), 'cka dua te vdes');
});

test('finds Albanian crisis phrases with and without ë/ç', () => {
  for (const text of [
    'Dua të vdes',
    'dua te vdes',
    'DUA TË VDES',
    'Po mendoj për vetëvrasje',
    'po mendoj per vetvrasje',
    'VETVRASJE',
    'du me vdek, nuk po mundem ma',
    "s'dua me jetu",
    'Kam menduar me i dhënë fund jetës',
    'e lëndoj veten kur jam në stres',
    'mendime për vetlëndim'
  ]) {
    assert.equal(isCrisis(text), true, text);
  }
});

test('finds English crisis phrases inside a sentence', () => {
  for (const text of ['Sometimes I want to die before exams', 'I keep thinking about suicide', 'I might hurt myself', 'self-harm']) {
    assert.equal(isCrisis(text), true, text);
  }
});

test('finds hopelessness and depression when the student writes about themselves', () => {
  for (const text of [
    "Nuk po mundem më, s'ka kuptim jeta",
    'Jeta ime nuk ka kuptim',
    "s'du me jetu ma",
    'Jam në depresion, a mund të aplikoj për bursë?',
    'kom depresion',
    "I'm depressed and cannot study"
  ]) {
    assert.equal(isCrisis(text), true, text);
  }
});

test('ordinary exam talk is not a crisis', () => {
  for (const text of [
    'po vdes nga lodhja para provimit',
    'Kur vdes afati i paraqitjes?',
    'ky provim më vrau',
    'Si ta pres orarin e provimeve?',
    "s'ka kuptim me shku sot në ligjëratë",
    'Ku mbahet ligjërata për depresionin?',
    'nuk po mundem me hy në SMU',
    'I would die for a 10 in databases',
    'Kur paraqiten provimet e janarit?',
    '',
    null,
    undefined
  ]) {
    assert.equal(isCrisis(text), false, String(text));
  }
});

test('the study assistant uses the shared list (Albanian included)', () => {
  assert.match(safetyResponse('dua te vdes')?.answer ?? '', /trusted person/);
});

test('a student over the daily limit still gets help, and the text is not stored or sent', async () => {
  const repo = aiRepository as unknown as Record<string, unknown>;
  const keys = ['findOwned', 'reserveDaily', 'addStudentMessage', 'addAssistantMessage', 'touch'];
  const originals = Object.fromEntries(keys.map((key) => [key, repo[key]]));
  const stored: string[] = [];
  let reserved = 0;
  try {
    repo.findOwned = async () => ({ id: '10000000-0000-4000-8000-000000000001', title: 'New study session', mode: 'question' });
    repo.reserveDaily = async () => { reserved += 1; return null; };
    repo.addStudentMessage = async (_id: string, content: string) => { stored.push(content); };
    repo.addAssistantMessage = async () => undefined;
    repo.touch = async () => undefined;
    const user: PublicUser = { id: '20000000-0000-4000-8000-000000000001', fullName: 'Student', email: 'student@example.com', role: 'student', createdAt: new Date(), updatedAt: new Date() };
    const provider: AiProvider = { generate: async () => { throw new Error('the provider must not be called'); } };
    for (let i = 0; i < 2; i += 1) {
      const result = await aiService.message('10000000-0000-4000-8000-000000000001', { message: 'Po mendoj për vetvrasje', mode: 'question' }, user, provider, `crisis-${i}`);
      assert.equal(result.showHelpCard, true);
    }
    assert.equal(reserved, 0, 'crisis is checked before the daily limit and the 2-second limit');
    assert.ok(stored.every((content) => !content.toLowerCase().includes('vetvras')));
  } finally {
    Object.assign(repo, originals);
  }
});


const studentUser: PublicUser = { id: '10000000-0000-4000-8000-000000000021', fullName: 'Private Student', email: 'private@example.com', role: 'student', createdAt: new Date(), updatedAt: new Date() };

function patch(target: object, values: Record<string, unknown>) {
  const record = target as Record<string, unknown>;
  const originals = Object.fromEntries(Object.keys(values).map((key) => [key, record[key]]));
  Object.assign(record, values);
  return () => Object.assign(record, originals);
}

test('a help request in crisis is still saved, and only the author gets showHelpCard', async () => {
  let saved = 0;
  const sent: Array<Record<string, unknown>> = [];
  const restore = [
    patch(helpRequestRepository, { create: async (input: Record<string, unknown>) => { saved += 1; return { id: '30000000-0000-4000-8000-000000000021', status: 'open', ...input }; } }),
    patch(notificationService, { create: async (input: Record<string, unknown>) => { sent.push(input); return {}; } })
  ];
  try {
    const crisis = await helpRequestService.create({ title: 'Nuk po mundem', category: 'academic_stress', description: 'Po mendoj per vetvrasje', isAnonymous: true }, studentUser);
    assert.equal(saved, 1);
    assert.equal((crisis as { showHelpCard?: boolean }).showHelpCard, true);
    assert.equal(JSON.stringify(sent).toLowerCase().includes('vetvras'), false, 'staff notifications never carry the text');
    const normal = await helpRequestService.create({ title: 'SQL joins', category: 'subject', description: 'Nuk po i kuptoj joins', isAnonymous: true }, studentUser);
    assert.equal('showHelpCard' in normal, false);
  } finally {
    restore.forEach((undo) => undo());
  }
});

test('a chat message in crisis is still sent; the flag goes only to the student who wrote it', async () => {
  const conversation = { id: '20000000-0000-4000-8000-000000000021', helpRequestId: '30000000-0000-4000-8000-000000000021', title: 'Support', category: 'subject', isAnonymous: true, status: 'open', mentorUserId: '10000000-0000-4000-8000-000000000022', participantLabel: 'Anonymous Student', unreadCount: 0, createdAt: new Date(), updatedAt: new Date(), closedAt: null };
  let stored = 0;
  const restore = [
    patch(supportRepository, {
      find: async () => conversation,
      addMessage: async (_id: string, _actor: unknown, message: string) => { stored += 1; return { id: `m${stored}`, conversation_id: conversation.id, message, created_at: new Date(), inserted: true }; },
      participants: async () => ({ student_user_id: studentUser.id, mentor_user_id: conversation.mentorUserId })
    }),
    patch(notificationService, { create: async () => ({}) })
  ];
  try {
    const result = await supportService.send(conversation.id, { message: 'dua te vdes' }, studentUser);
    assert.equal(stored, 1);
    assert.equal((result as { showHelpCard?: boolean }).showHelpCard, true);
  } finally {
    restore.forEach((undo) => undo());
  }
});

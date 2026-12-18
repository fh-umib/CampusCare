import axios from 'axios';
import type { Announcement, AnnouncementList } from '../types/announcement';
import { apiClient, type ApiResponse } from './apiClient';

const SAVED_KEY = 'campuscare_announcements_v1';
const MY_COURSES_KEY = 'campuscare_my_courses_v1';

/**
 * Examples only, so the page can be tried before the server part (T4) exists.
 * They are shown with a clear "Shembull" label and are not real announcements.
 */
export const SAMPLE_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'shembull-1',
    title: 'Provimi i Matematikës 1 u zhvendos',
    course: 'Matematika 1',
    body: 'Provimi mbahet në të njëjtën ditë, por në orë dhe sallë tjetër.',
    status: 'changed',
    details: { when: '12:00', room: 'S201' },
    previous: { when: '10:00', room: 'S105' },
    authorRole: 'mentor',
    publishedAt: '2027-01-20T09:00:00Z',
    updatedAt: '2027-01-21T08:30:00Z'
  },
  {
    id: 'shembull-2',
    title: 'Ligjërata e Programimit sot nuk mbahet',
    course: 'Programimi 1',
    body: 'Ligjërata e sotme anulohet. Materiali shtohet në SMU.',
    status: 'cancelled',
    details: { when: '14:00', room: 'Amfiteatri 2' },
    authorRole: 'admin',
    publishedAt: '2027-01-21T07:45:00Z'
  },
  {
    id: 'shembull-3',
    title: 'Konsultimet para provimit të Fizikës',
    course: 'Fizika',
    body: 'Konsultimet mbahen të mërkurën. Sillni pyetjet nga ushtrimet.',
    status: 'active',
    details: { when: 'E mërkurë, 11:00', room: 'S012' },
    authorRole: 'mentor',
    publishedAt: '2027-01-19T12:00:00Z'
  },
  {
    id: 'shembull-4',
    title: 'Grupi i studimit për Statistikë',
    course: 'Statistika',
    body: 'Takim i hapur për këdo që përgatitet për afatin e janarit.',
    status: 'expired',
    details: { when: '15.01.2027, 16:00', room: 'Biblioteka' },
    authorRole: 'mentor',
    publishedAt: '2027-01-10T10:00:00Z',
    validUntil: '2027-01-15'
  }
];

function readSaved(): AnnouncementList | null {
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { items: Announcement[]; savedAt: string };
    return Array.isArray(parsed.items) ? { items: parsed.items, source: 'saved', savedAt: parsed.savedAt } : null;
  } catch {
    return null;
  }
}

export const announcementService = {
  /**
   * Server first. If the server has no announcements part yet, show the examples.
   * Without internet, show the last list saved on this phone.
   */
  async list(): Promise<AnnouncementList> {
    try {
      const response = await apiClient.get<ApiResponse<Announcement[]>>('/announcements');
      const items = response.data.data;
      localStorage.setItem(SAVED_KEY, JSON.stringify({ items, savedAt: new Date().toISOString() }));
      return { items, source: 'server' };
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return { items: SAMPLE_ANNOUNCEMENTS, source: 'sample' };
      }
      const saved = readSaved();
      if (saved) return saved;
      throw error;
    }
  }
};

/** "Lëndët e mia": kept only on this phone, never sent anywhere. */
export const myCourses = {
  read(): string[] {
    try {
      const value = JSON.parse(localStorage.getItem(MY_COURSES_KEY) ?? '[]') as unknown;
      return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
    } catch {
      return [];
    }
  },
  write(courses: string[]) {
    localStorage.setItem(MY_COURSES_KEY, JSON.stringify(courses));
  }
};

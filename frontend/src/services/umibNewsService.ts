import { apiClient, type ApiResponse } from './apiClient';

const SAVED_KEY = 'campuscare_umib_news_v1';
const FACULTY_KEY = 'campuscare_umib_news_faculty_v1';

/** The names umib.net uses for its six faculties. */
export const FACULTIES = [
  'Fakulteti Ekonomik',
  'Fakulteti i Edukimit',
  'Fakulteti i Gjeoshkencave',
  'Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike',
  'Fakulteti i Teknologjisë Ushqimore',
  'Fakulteti Juridik'
];

export type UmibNewsItem = { id: string; title: string; summary: string; url: string; publishedAt: string; faculties: string[] };

export type UmibNewsList = {
  items: UmibNewsItem[];
  /** When umib.net last answered. */
  fetchedAt: string;
  /** True when these are the last known news, not the ones of now. */
  stale: boolean;
};

function readSaved(): UmibNewsList | null {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_KEY) ?? 'null') as UmibNewsList | null;
    return saved && Array.isArray(saved.items) ? { ...saved, stale: true } : null;
  } catch {
    return null;
  }
}

/** A full or blocked storage must never hide the news. */
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // nothing to do
  }
}

export const umibNewsService = {
  /** From the server. When it does not answer, the last list saved on this phone. */
  async list(): Promise<UmibNewsList> {
    try {
      const { data } = (await apiClient.get<ApiResponse<UmibNewsList>>('/umib-news')).data;
      save(SAVED_KEY, JSON.stringify(data));
      return data;
    } catch (error) {
      const saved = readSaved();
      if (saved) return saved;
      throw error;
    }
  }
};

/** The chosen faculty: kept only on this phone, never sent anywhere. */
export const myFaculty = {
  read(): string {
    try {
      const value = localStorage.getItem(FACULTY_KEY) ?? '';
      return FACULTIES.includes(value) ? value : '';
    } catch {
      return '';
    }
  },
  write: (faculty: string) => save(FACULTY_KEY, faculty)
};

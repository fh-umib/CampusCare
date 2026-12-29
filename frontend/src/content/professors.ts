export type Professor = {
  id: string;
  name: string;
  title: string;
  officeCode: string | null;
  consultationHours: string | null;
  sourceUrl: string;
  checkedAt: string;
  isSample: boolean;
};

export const PROFESSORS_SOURCE_URL = 'https://umib.net/akademik-stafi/';

export const professors: Professor[] = [
  {
    id: 'sample-1',
    name: 'Profesor A (shembull)',
    title: 'Prof. dr.',
    officeCode: null,
    consultationHours: 'E hënë 10:00–12:00 (Shembull)',
    sourceUrl: PROFESSORS_SOURCE_URL,
    checkedAt: '2026-12-29',
    isSample: true,
  },
  {
    id: 'sample-2',
    name: 'Profesor B (shembull)',
    title: 'Prof. asoc. dr.',
    officeCode: null,
    consultationHours: 'E mërkurë 13:00–15:00 (Shembull)',
    sourceUrl: PROFESSORS_SOURCE_URL,
    checkedAt: '2026-12-29',
    isSample: true,
  },
  {
    id: 'sample-3',
    name: 'Profesor C (shembull)',
    title: 'Prof. ass. dr.',
    officeCode: null,
    consultationHours: null,
    sourceUrl: PROFESSORS_SOURCE_URL,
    checkedAt: '2026-12-29',
    isSample: true,
  },
];

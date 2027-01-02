const base = '/models/campus-v1';

export const buildings = [
  {
    id: 'objekti2', node: 'FIMK', label: 'FIMK', anchor: [56, 1, 22],
    film: base + '-film.mp4', mobile: base + '-film-720.mp4', still: base + '-entrance.jpg',
    description: 'Video pa zë. Nga porta e universitetit kalojmë pranë Rektoratit dhe mbërrijmë te hyrja e FIMK-së.',
    alt: 'Hyrja e FIMK-së dhe tabela e dy fakulteteve',
    framing: [
      [0, 45], [3.9, 43], [5, 49], [6.18, 72], [7.05, 31], [8, 37],
      [8.4, 28], [9.04, 82], [9.65, 66], [10.6, 57], [11.7, 51],
      [13.1, 41], [14, 46], [15, 53], [16, 56.5], [17, 55], [19.5, 52.6],
    ],
  },
  {
    id: 'objekti1', node: 'BIG_BUILDING', label: 'Objekti 1', anchor: [-70, -8, 30],
    film: base + '-film2.mp4', mobile: base + '-film2-720.mp4', still: base + '-entrance2.jpg',
    description: 'Video pa zë. Nga porta e universitetit kalojmë pranë Rektoratit dhe ndalemi përballë shkallëve dhe dyerve të xhamit të Objektit 1.',
    alt: 'Shkallët me parmakë dhe hyrja prej xhami e Objektit 1',
    // Horizontal crop in percent. Follow the west road, glazed box and finally the doors.
    framing: [
      [0, 45], [3.9, 43], [5, 48], [6, 68], [7.1, 23], [7.7, 22],
      [8.2, 32], [8.95, 78], [9.6, 51], [10.6, 31], [11.1, 32],
      [12.6, 52], [13.55, 56], [14.65, 65], [15.1, 64], [16, 53],
      [17.15, 44.5], [18.1, 47], [19.8, 50],
    ],
  },
] as const;

export type Building = typeof buildings[number];

export const faculties = [
  { id: 'fimk', name: 'Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike', building: 'objekti2' },
  { id: 'ekonomik', name: 'Fakulteti Ekonomik', building: 'objekti2' },
  { id: 'juridik', name: 'Fakulteti Juridik', building: 'objekti1' },
  { id: 'gjeoshkenca', name: 'Fakulteti i Gjeoshkencave', building: 'objekti1' },
  { id: 'ushqimore', name: 'Fakulteti i Teknologjisë Ushqimore', building: 'objekti1' },
  { id: 'edukim', name: 'Fakulteti i Edukimit', building: 'objekti1' },
] as const satisfies readonly { id: string, name: string, building: Building['id'] }[];

export type FacultyId = typeof faculties[number]['id'];

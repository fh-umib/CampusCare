/**
 * Public UMIB documents for "Pyet CampusCare". The PDFs are scans without a text layer, so
 * the text is typed here once, article by article.
 *
 * The text follows the original, with only its spelling mistakes corrected. Dates, grades and
 * deadlines are never changed. Letterheads, signatures, names of people and contact details are left out.
 *
 * Corrected in the regulation: 4.1, 4.2, 4.5.2, 5.1, 5.3, 6.1 and its footnote, 6.2, 7.4, 7.5, 8.1, 8.5.
 * Corrected in the call: the introduction, I, II.1, II.2 and the last line.
 *
 * `checked` becomes true only after a second person has compared the text with the PDF.
 * Unchecked documents must never be shown to students.
 */

export type DocumentSection = {
  id: string;
  /** How the document itself names the part, e.g. "Neni 4". */
  label: string;
  title: string;
  page: number;
  /** One entry for each paragraph or numbered point. */
  text: string[];
  /** Our own words, shown apart from the text when one of these points (by its number) fits the question. */
  remark?: { points: string[]; text: string };
};

export type UmibDocument = {
  id: string;
  sourceName: string;
  sourceUrl: string;
  sourceVersion: string;
  /** Date of the document. The newest one is shown first. */
  publishedOn: string;
  /** Word beginnings that name the subject. Without one in the question, the document is not searched. */
  subject: string[];
  /** Shown with every answer from this document, e.g. that a deadline has passed. */
  note?: string;
  validUntil: string;
  checked: boolean;
  sections: DocumentSection[];
};

export const documents: UmibDocument[] = [
  {
    id: 'rregullorja-bursat-2021',
    sourceName: 'Rregullorja për ndarjen e bursave, UMIB',
    sourceUrl: 'https://umib.net/wp-content/uploads/2021/11/Rregollore-per-Ndarjen-e-Bursave-dhe-Shperblimeve-tjera-per-Studente.pdf',
    // sha256 c11596a3ed0be9341a7761186b7b888b57bc5d88ba2a77c1dac209951fbf8a22
    sourceVersion: 'miratuar më 23.11.2021, lexuar më 26.12.2026, kontrolluar për herë të dytë më 01.01.2027',
    publishedOn: '2021-11-23',
    subject: ['burs'],
    validUntil: '2027-09-30',
    checked: true,
    sections: [
      {
        id: 'neni-1',
        label: 'Neni 1',
        title: 'Fushëveprimtaria',
        page: 1,
        text: [
          'Kjo rregullore ka për qëllim rregullimin e procesit të ndarjes së bursave për studentë. Bursë për studentë konsiderohet shuma financiare e ndarë nga Universiteti për studentët e nivelit Bachelor dhe Master gjatë një viti akademik që plotësojnë kriteret e paracaktuara me këtë rregullore.'
        ]
      },
      {
        id: 'neni-2',
        label: 'Neni 2',
        title: 'Llojet e bursave',
        page: 1,
        text: [
          'Universiteti me anë të konkursit përcakton kushtet për aplikim për bursë studentore për nivelin e studimeve dhe llojin e bursës:',
          'Bursë studentore është shuma financiare të cilën e përfitojnë studentët që plotësojnë kriteret e paracaktuara me këtë rregullore.'
        ]
      },
      {
        id: 'neni-3',
        label: 'Neni 3',
        title: 'Buxheti dhe lartësia e bursës',
        page: 1,
        text: [
          'Lartësia e shumës financiare të bursës përcaktohet nga kriteret e mëposhtme:',
          '3.1 Nga numri i studentëve që përmbushin kushtet për përfitimin e bursës',
          '3.2 Nga buxheti i ndarë nga Universiteti për këtë destinim',
          '3.3 Lartësia e bursës universitare do të përcaktohet nga Këshilli Drejtues i Universitetit, për çdo vit akademik, me një vendim të veçantë, varësisht nga buxheti dhe numri i studentëve që i plotësojnë kushtet.'
        ]
      },
      {
        // Starts on page 1 and ends on page 2 (point 4.5).
        id: 'neni-4',
        label: 'Neni 4',
        title: 'Kriteret për përfitimin e bursave',
        page: 1,
        // Decided by Flutura in #101: the regulation is the source, kept apart from the call.
        remark: {
          points: ['4.5', '4.5.4'],
          text: 'Për masterin te Juridiku, Ekonomiku dhe Edukimi: rregullorja e vitit 2021 kërkon 9.00. Konkursi i 17.11.2026 nuk e përmend, prandaj pyete fakultetin para se të aplikosh.'
        },
        text: [
          'Kushtet për aplikim për bursë studentore janë:',
          '4.1 të jenë studentë të rregullt të Universitetit “Isa Boletini”, në Mitrovicë,',
          '4.2 të jenë studentë të vitit të dytë e më lart,',
          '4.3 të mos kenë vit të përsëritur të studimeve,',
          '4.4 të kenë dhënë të gjitha provimet e vitit paraprak përkatës të studimeve deri në afatin e shtatorit,',
          '4.5 të kenë notë mesatare të studimeve më së paku:',
          '4.5.1 Tetë pikë zero (8.0) – për studentët e nivelit të studimeve Bachelor në Fakultetin e Gjeoshkencave, Fakultetin e Teknologjisë Ushqimore dhe Fakultetin e Inxhinierisë Mekanike dhe Kompjuterike; dhe',
          '4.5.2 Nëntë pikë zero (9.00) – për studentët e nivelit të studimeve Bachelor të Fakultetit Juridik, Ekonomik dhe të Edukimit.',
          '4.5.3 Tetë pikë pesë (8.5) – për studentët e nivelit të studimeve Master në Fakultetin e Gjeoshkencave, Fakultetin e Teknologjisë Ushqimore dhe Fakultetin e Inxhinierisë Mekanike dhe Kompjuterike;',
          '4.5.4 Nëntë pikë zero (9.00) – për studentët e nivelit të studimeve Master të Fakultetit Juridik, Ekonomik dhe të Edukimit.'
        ]
      },
      {
        id: 'neni-5',
        label: 'Neni 5',
        title: 'Pengesat dhe ndalesat për dhënien e bursës studentore',
        page: 2,
        text: [
          'Studentët të cilët plotësojnë kriteret nga Neni 4, por nuk mund të marrin bursë nga Universiteti janë:',
          '5.1 Studentët ndaj të cilëve Komisionet disiplinore kanë shqiptuar masa disiplinore gjatë studimeve në Universitetin e Mitrovicës “Isa Boletini”, të cilëve nuk u takon bursa.',
          '5.2 Studentët që janë të dënuar nga gjykata me aktgjykim të plotfuqishëm dhe të ekzekutueshëm për vepër penale gjatë kohës së studimeve.',
          '5.3 Pjesë e aplikimit do të jetë edhe deklarata nën betim nga studenti se i njëjti nuk ka ndalesa për ndarjen e bursës siç parashihet në dy nënparagrafët e mësipërm.',
          '5.4 Zyra Ligjore në kuadër të Rektoratit përgatit formularin e deklaratës nga paragrafi 2 i këtij neni.',
          '5.5 Deklarata plotësohet dhe nënshkruhet nga secili student që aplikon për bursë.'
        ]
      },
      {
        id: 'neni-6',
        label: 'Neni 6',
        title: 'Afatet procedurale',
        page: 2,
        text: [
          'Afatet kohore për fillimin dhe përfundimin e procedurave të konkursit të bursave të studentëve:',
          '6.1 Afati për aplikim për bursa të studentëve duhet të jetë së paku 7 (shtatë) ditë, e më së shumti 15 (pesëmbëdhjetë) ditë nga dita e shpalljes së konkursit.',
          '6.2 Afati për shqyrtim të aplikimeve dhe shpallje të përfituesve duhet të jetë jo më shumë se 5 ditë pune.',
          '6.3 Afati për ankesa nga studentët pas shpalljes së rezultateve është 2 ditë pune.',
          '6.4 Afati për shqyrtim të ankesave nga komisioni për ankesa është 2 ditë pune.',
          // Footnote 1 of the document, on point 6.1.
          'Kohëzgjatja e konkursit përcaktohet me vendim të Këshillit drejtues çdo vit akademik, varësisht nga dinamika e proceseve akademike'
        ]
      },
      {
        id: 'neni-7',
        label: 'Neni 7',
        title: 'Komisioni për ndarjen e bursave',
        page: 3,
        text: [
          'Vlerësimin e aplikimeve për bursa të studentëve e bën komisioni i emëruar nga Këshilli drejtues i Universitetit. Ky komision në përbërje duhet të ketë 3 (tre) anëtarë:',
          '7.1 Një përfaqësues i Këshillit drejtues',
          '7.2 Një përfaqësues i stafit akademik (me titull së paku Profesor asistent)',
          '7.3 Një përfaqësues i zyrës ligjore',
          '7.4 Parlamenti studentor mund të dërgojë një (1) përfaqësues (student) si vëzhgues (pa të drejtë vote), i cili nuk është pjesë e konkursit.',
          '7.5 Komisioni mban përgjegjësi ligjore për punën e tij.'
        ]
      },
      {
        id: 'neni-8',
        label: 'Neni 8',
        title: 'Komisioni për ankesa',
        page: 3,
        text: [
          'Këshilli drejtues njëkohësisht emëron Komisionin dhe kryesuesin e komisionit për ankesa i cili në përbërje ka 3 (tre) anëtarë:',
          '8.1 Një anëtar i Këshillit drejtues',
          '8.2 Prorektori i Universitetit për çështje financiare',
          '8.3 Sekretari i Universitetit',
          '8.4. Komisioni vepron në bazë të ankesave të palëve dhe vendimet i merr në pajtueshmëri me Ligjin për Procedurën Administrative, Statutin e Universitetit, këtë Rregullore dhe konkursin për bursa.',
          '8.5. Komisioni mban përgjegjësi ligjore për punën e tij.'
        ]
      },
      {
        id: 'neni-9',
        label: 'Neni 9',
        title: 'Shpallja e konkursit',
        page: 3,
        text: [
          'Shpallja e konkursit për bursa duhet të bëhet në afat kohor jo më shumë se 60 ditë pas mbylljes së afatit për regjistrim të semestrit dimëror.'
        ]
      },
      {
        id: 'neni-10',
        label: 'Neni 10',
        title: 'Hyrja në fuqi',
        page: 3,
        text: ['Kjo rregullore hyn në fuqi nga data 23.11.2021.']
      }
    ]
  },
  {
    id: 'konkursi-bursat-2026',
    sourceName: 'Konkursi për bursa universitare, UMIB',
    sourceUrl: 'https://umib.net/wp-content/uploads/2026/11/Konkurs-per-ndarjen-e-bursave-universitare-per-studentet-e-studimeve-bachelor-dhe-master-te-UIBM.pdf',
    // sha256 92cf6c606197d9d9c10a219c5ba54a65726e1561c7c795de86d7011972081eb1
    sourceVersion: 'konkursi i 17.11.2026, lexuar më 26.12.2026, kontrolluar për herë të dytë më 01.01.2027',
    publishedOn: '2026-11-17',
    subject: ['burs'],
    note: 'Afati i këtij konkursi u mbyll më 25.11.2026.',
    validUntil: '2027-09-30',
    checked: true,
    // The parts of the call have no titles of their own. The titles here are ours.
    sections: [
      {
        id: 'hyrja',
        label: 'Hyrja',
        title: 'Për kë është konkursi',
        page: 1,
        text: [
          'Duke u bazuar në nenin 24 të Statutit të Universitetit “Isa Boletini” në Mitrovicë, Këshilli Drejtues në mbledhjen e mbajtur më 13.11.2026, vendosi që të shpallë:',
          'KONKURS',
          'Për ndarjen e bursave universitare për studentët e studimeve themelore bachelor dhe studimet master të Universitetit “Isa Boletini” në Mitrovicë, për vitin akademik 2025/2026.'
        ]
      },
      {
        id: 'pika-1',
        label: 'Pika I',
        title: 'Kujt i ndahet bursa',
        page: 1,
        text: ['Bursa universitare u ndahet studentëve të studimeve bachelor dhe studimeve master.']
      },
      {
        id: 'pika-2',
        label: 'Pika II',
        title: 'Kushtet',
        page: 1,
        // Unlike article 4.5.4 of the regulation, the call gives no average for master
        // students of Law, Economics and Education.
        text: [
          'Të drejtë aplikimi për bursë universitare kanë studentët, të cilët i plotësojnë këto kushte:',
          '1. të jenë studentë të rregullt të Universitetit të Mitrovicës;',
          '2. të jenë studentë të vitit të dytë e më lart;',
          '3. të mos kenë vit të përsëritur të studimeve;',
          '4. të kenë dhënë të gjitha provimet e vitit paraprak përkatës të studimeve në afatin e shtatorit;',
          '5. të kenë notë mesatare të studimeve më së paku:',
          '8.0 (tetë pikë zero) — për studentët e studimeve bachelor në Fakultetin e Gjeoshkencave, Fakultetin e Teknologjisë Ushqimore dhe Fakultetin e Inxhinierisë Mekanike dhe Kompjuterike;',
          '9.00 (nëntë pikë zero) — për studentët e studimeve bachelor në Fakultetin Juridik, Ekonomik dhe të Edukimit;',
          '8.5 (tetë pikë pesë) — për studentët e studimeve master në Fakultetin e Gjeoshkencave; Fakultetin e Teknologjisë Ushqimore dhe Fakultetin e Inxhinierisë Mekanike dhe Kompjuterike;'
        ]
      },
      {
        id: 'pika-3',
        label: 'Pika III',
        title: 'Dokumentet',
        page: 1,
        text: [
          'Studentët që i plotësojnë kushtet nga pika II e këtij vendimi duhet t\'i paraqesin këto dokumente:',
          'Dëshminë e aplikimit për bursë në SMU',
          'Vërtetimi për statusin e studentit (lëshohet nga Fakulteti)',
          'Pasqyra e notave (lëshohet nga Fakulteti)',
          'Deklarata nën betim e nënshkruar.'
        ]
      },
      {
        id: 'pika-4',
        label: 'Pika IV',
        title: 'Shuma e bursës',
        page: 1,
        text: [
          'Shuma e mjeteve që do të ndahet për bursa universitare caktohet me vendim të veçantë të Këshillit Drejtues.',
          'Studentët bursistë do ta gëzojnë këtë të drejtë për vitin akademik 2025/2026.'
        ]
      },
      {
        id: 'afati',
        label: 'Fundi i konkursit',
        title: 'Afati dhe dorëzimi',
        page: 1,
        text: [
          'Afati i aplikimit zgjat prej datës 18.11.2026 deri më 25.11.2026.',
          'Dorëzimi i dokumentacionit bëhet në fakultetet përkatëse.',
          'Shkarkoni Fletëparaqitjen nga raporti i aplikimit në SMU',
          'Shkarkoni deklaratën nën betim'
        ]
      }
    ]
  }
];

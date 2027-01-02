/**
 * Albanian texts for the demo path (A7): entry, login, menu, Njoftimet, Pyet, Stress,
 * Help and the chat. No package: one plain object, so a missing text is a build error.
 *
 * Rules for these texts (Anila/TEKSTET-SHQIP.md):
 * - short sentences, "ti" form, no promises we cannot keep (no "24/7", no "gjithmonë");
 * - an error says what happened and what to do next.
 */
export const sq = {
  common: {
    appTagline: 'Mbështetje për studentët e UMIB-së',
    backHome: 'Kthehu në fillim',
    skipToContent: 'Kalo te përmbajtja',
    logout: 'Dil',
    tryAgain: 'Provo përsëri'
  },

  roles: {
    student: 'Student',
    mentor: 'Mentor',
    admin: 'Administrator',
    workspace: { student: 'Hapësira e studentit', mentor: 'Hapësira e mentorit', admin: 'Hapësira e administratës' }
  },

  /** Menu: Gjej · Pyet · Bashkohu, then the account. */
  nav: {
    label: 'Menyja kryesore',
    mobileLabel: 'Menyja',
    quickLabel: 'Menyja e shpejtë',
    groups: { find: 'Gjej', ask: 'Pyet', join: 'Bashkohu', account: 'Llogaria' },
    dashboard: 'Paneli',
    announcements: 'Njoftimet',
    lostFound: 'Të humbura e të gjetura',
    askCampusCare: 'Pyet CampusCare',
    help: 'Ndihmë anonime',
    stress: 'Stresi i provimeve',
    mood: 'Si ndihesh',
    assistant: 'Asistenti i studimit',
    skills: 'Aftësitë',
    events: 'Hakatone dhe evente',
    profile: 'Profili',
    users: 'Përdoruesit',
    auditLogs: 'Regjistri i veprimeve',
    short: { dashboard: 'Paneli', announcements: 'Njoftime', ask: 'Pyet', help: 'Ndihmë', stress: 'Stresi', profile: 'Profili' }
  },

  entry: {
    eyebrow: 'Hyrja',
    title: 'Si do ta përdorësh CampusCare?',
    steps: ['Zgjidh rolin', 'Krijo llogari ose hyr', 'Hap hapësirën tënde'],
    haveAccount: 'Kam llogari',
    adminNote: 'Llogaritë e administratës krijohen vetëm nga ekipi.',
    cards: {
      student: {
        title: 'Student',
        badge: 'Për ty',
        description: 'Pyet anonimisht, shëno si i ndjen provimet dhe gjej njoftimet e lëndëve.',
        features: ['Pyet anonimisht', 'Stresi dhe gjendja', 'Ndaj aftësitë'],
        action: 'Vazhdo si student'
      },
      mentor: {
        title: 'Mentor',
        badge: 'Për mentorët',
        description: 'Lexo kërkesat e studentëve dhe përgjigju në bisedë, pa e ditur kush janë.',
        features: ['Kërkesat', 'Përgjigju në bisedë', 'Posto njoftime'],
        action: 'Vazhdo si mentor'
      },
      admin: {
        title: 'Administrata',
        badge: 'Qasje e mbrojtur',
        description: 'Për stafin e autorizuar që ndjek punën e platformës.',
        features: ['Pasqyra', 'Raporte', 'Vetëm me ftesë'],
        action: 'Hyr si administratë'
      }
    },
    trust: ['Ndihmë anonime', 'Burime zyrtare', 'Pa reklama']
  },

  login: {
    chooseRole: 'Zgjidh rolin',
    panels: {
      student: {
        eyebrow: 'Student',
        title: 'Mirë se u ktheve.',
        description: 'Kërkesat e tua, stresi i provimeve dhe njoftimet e lëndëve, në një vend.',
        benefits: ['Paneli yt', 'Ndihmë anonime', 'Stresi dhe gjendja']
      },
      mentor: {
        eyebrow: 'Mentor',
        title: 'Ndihmo studentët që presin përgjigje.',
        description: 'Lexo kërkesat, përgjigju në bisedë dhe posto njoftime për lëndët.',
        benefits: ['Kërkesat që presin', 'Biseda me studentin', 'Njoftimet']
      },
      admin: {
        eyebrow: 'Administrata',
        title: 'Hyr në pasqyrën e CampusCare.',
        description: 'Ndiq punën e platformës dhe menaxho llogaritë.',
        benefits: ['Statistikat', 'Llogaritë', 'Regjistri i veprimeve']
      }
    },
    afterLogin: 'Pasi të hysh',
    accessTitle: 'Qasja në CampusCare',
    accessText: 'Hyr me llogarinë tënde për të hapur faqet e rolit tënd.',
    title: 'Hyr në CampusCare',
    subtitle: 'Shkruaj email-in dhe fjalëkalimin.',
    verifyTitle: 'Konfirmo që je ti',
    verifyText: 'Shkruaj kodin me 6 shifra nga aplikacioni i autentikimit.',
    email: 'Email',
    password: 'Fjalëkalimi',
    forgot: 'Ke harruar fjalëkalimin?',
    code: 'Kodi i verifikimit',
    submit: 'Hyr',
    submitting: 'Po hyn…',
    verify: 'Konfirmo dhe vazhdo',
    verifying: 'Po konfirmohet…',
    backToLogin: 'Kthehu te hyrja',
    adminTitle: 'Hyrja e administratës',
    adminBadge: 'Rol i kufizuar',
    adminText: 'Llogaritë e administratës krijohen vetëm nga ekipi.',
    otherRole: 'Zgjidh rol tjetër',
    adminFooter: 'Studentët dhe mentorët mund ta krijojnë llogarinë vetë.',
    newTitle: 'I ri në CampusCare?',
    newText: 'Zgjidh rolin fillimisht, që regjistrimi të të udhëheqë.',
    create: 'Krijo llogari',
    errors: {
      required: 'Shkruaj email-in dhe fjalëkalimin.',
      code: 'Shkruaj kodin me 6 shifra nga aplikacioni i autentikimit.'
    }
  },

  /** The public front page (/). The three open pages come first, the modules after login. */
  landing: {
    tagline: 'Mbështetje për studentët e UMIB-së',
    nav: { label: 'Menyja e faqes kryesore', modules: 'Modulet', start: 'Fillo', dashboard: 'Shko te paneli' },
    eyebrow: 'Për studentët e UMIB-së',
    title: 'Njoftimet, përgjigjet dhe ndihma,',
    titleAccent: 'në një vend.',
    lead: 'Shiko njoftimet e lëndëve, pyet për afatet e provimeve dhe kërko ndihmë, edhe anonimisht. Hyr në muzeun e FIMK-së përmes kampusit 3D.',
    cta3d: 'Shiko kampusin në 3D',
    start: 'Fillo',
    login: 'Hyr',
    trust: ['Tri faqe hapen pa llogari', 'Ndihmë anonime', 'Burime zyrtare'],
    campus: {
      alt: 'Kampusi i Universitetit “Isa Boletini” në Mitrovicë, i ndërtuar në 3D nga ekipi ynë',
      caption: 'Kampusi i UMIB-së, i ndërtuar në 3D. Kliko dhe hyr në muzeun e FIMK-së.'
    },
    preview: {
      title: 'CampusCare',
      subtitle: 'Hapësira e studentit',
      items: [
        ['help', 'Ndihmë anonime', 'Pyet, edhe pa e treguar emrin'],
        ['announcement', 'Njoftimet', 'Ndryshimet e orarit dhe afatet'],
        ['question', 'Pyet CampusCare', 'Afatet nga kalendari zyrtar'],
        ['stress', 'Stresi i provimeve', 'Si i ndjen provimet, sipas lëndës'],
        ['lostFound', 'Të humbura', 'Lajmëro ose gjej sende'],
        ['museum', 'Muzeu i FIMK-së', 'Arritjet e studentëve']
      ]
    },
    open: {
      kicker: 'Pa llogari',
      title: 'Fillo nga këtu, pa llogari.',
      text: 'Nuk të duhet regjistrim për t\'i parë njoftimet, për të pyetur ose për të hyrë në muze.',
      badge: 'Pa llogari',
      cards: [
        { to: '/njoftimet', icon: 'announcement', title: 'Njoftimet', text: 'Ndryshimet e orarit, afatet dhe njoftimet e lëndëve, me burim dhe datë.', action: 'Hape Njoftimet' },
        { to: '/pyet', icon: 'question', title: 'Pyet CampusCare', text: 'Pyet për afatet e provimeve dhe regjistrimit. Përgjigja vjen nga kalendari zyrtar, me burim.', action: 'Bëj një pyetje' },
        { to: '/muzeu', icon: 'museum', title: 'Muzeu i FIMK-së', text: 'Fluturo mbi kampusin në 3D dhe hyr në muzeun me arritjet e studentëve.', action: 'Hyr në muze' },
        { to: '/udhezuesi-viti-pare', icon: 'student', title: 'Udhëzuesi për studentët', text: 'Gjej informatat kryesore që të duhen për të filluar vitin e parë në universitet.', action: 'Hape udhëzuesin' },
        { to: '/klubet', icon: 'skills', title: 'Klubet e FIMK-së', text: 'Programim, Cyber Security, Data Science dhe Dizajn Grafik: çka bëjnë dhe si bëhesh anëtar.', action: 'Shiko klubet' }
      ]
    },
    modules: {
      kicker: 'Pasi të hysh',
      title: 'Me llogari, CampusCare të ndihmon edhe më shumë.',
      text: 'Këto module hapen pasi të krijosh llogari si student ose mentor.',
      items: [
        { icon: 'help', title: 'Ndihmë anonime', badge: 'Mbështetje', text: 'Pyet për mësimet, projektet ose si ndihesh. Mentori të përgjigjet në bisedë, pa e ditur kush je.', color: '#0d9e8a' },
        { icon: 'skills', title: 'Aftësitë', badge: 'Bashkëpunim', text: 'Trego çka di të bësh dhe gjej studentë ose mentorë sipas aftësisë.', color: '#2563eb' },
        { icon: 'stress', title: 'Stresi i provimeve', badge: 'Për ty', text: 'Shëno si i ndjen provimet, sipas lëndës, dhe shih kur afrohen javët e rënda.', color: '#d97706' },
        { icon: 'mood', title: 'Si ndihesh', badge: 'Çdo javë', text: 'Një kontroll i shkurtër i gjendjes, vetëm për ty.', color: '#7c3aed' },
        { icon: 'lostFound', title: 'Të humbura e të gjetura', badge: 'Kampusi', text: 'Lajmëro ose gjej sende, me vendin, datën dhe statusin.', color: '#059669' },
        { icon: 'dashboard', title: 'Paneli dhe profili', badge: 'Pasqyra jote', text: 'Një pasqyrë e kërkesave, njoftimeve dhe veprimeve të shpejta.', color: '#0b1d35' }
      ]
    },
    roles: {
      kicker: 'Rolet',
      title: 'Zgjidh si do ta përdorësh.',
      text: 'Studentët dhe mentorët e krijojnë llogarinë vetë. Llogaritë e administratës krijohen vetëm nga ekipi.',
      adminNote: 'Llogaritë e administratës krijohen vetëm nga ekipi.'
    },
    final: {
      title: 'Gati për të filluar?',
      text: 'Zgjidh rolin dhe hap hapësirën tënde. Ose fillo pa llogari, te njoftimet dhe muzeu.',
      trust: ['Ndihmë anonime', 'Burime zyrtare', 'Pa reklama']
    },
    footer: {
      copy: 'Platformë mbështetjeje për studentët: njoftime, përgjigje, ndihmë dhe muzeu i fakultetit.',
      adminNote: 'Llogaritë e administratës krijohen vetëm nga ekipi.',
      open: 'Pa llogari',
      access: 'Qasja',
      student: 'Llogari studenti',
      mentor: 'Llogari mentori',
      admin: 'Hyrja e administratës',
      bottomLeft: 'Ndërtuar nga studentët për studentët, UPSHIFT Mitrovica 2026.',
      bottomRight: 'Universiteti "Isa Boletini", Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike'
    }
  },

  notFound: {
    pill: 'Faqja nuk u gjet',
    title: 'Kjo faqe nuk ekziston.',
    text: 'Linku mund të jetë i gabuar, ose faqja është zhvendosur.',
    home: 'Kthehu në fillim',
    dashboard: 'Shko te paneli',
    start: 'Zgjidh rolin',
    login: 'Hyr',
    usefulTitle: 'Faqe që hapen pa llogari',
    usefulLabel: 'Faqe të dobishme',
    useful: [
      { to: '/njoftimet', label: 'Njoftimet' },
      { to: '/pyet', label: 'Pyet CampusCare' },
      { to: '/muzeu', label: 'Muzeu i FIMK-së' }
    ]
  },

  /** Messages shown when a request to the server fails. */
  errors: {
    offline: 'Nuk u lidhëm me CampusCare. Kontrollo internetin dhe provo përsëri.',
    server: 'CampusCare nuk po përgjigjet tani. Provo përsëri pas pak.',
    unknown: 'Diçka nuk shkoi mirë. Provo përsëri.',
    session: 'Seanca jote mbaroi. Hyr përsëri.',
    forbidden: 'Nuk ke qasje në këtë faqe.',
    notFound: 'Nuk u gjet. Mund të jetë fshirë.',
    tooMany: 'Shumë përpjekje. Prit pak dhe provo përsëri.',
    invalidLogin: 'Email-i ose fjalëkalimi nuk është i saktë.',
    events: 'Eventet kanë nevojë për një përditësim të bazës së të dhënave. Njofto administratën.',
    ai: 'Asistenti i studimit nuk është i hapur tani. Llogaria dhe seancat e tua janë ruajtur.'
  },

  chat: {
    title: 'Biseda',
    loading: 'Po hapet biseda…',
    empty: 'Ende pa mesazhe. Shkruaj i pari.',
    placeholderStudent: 'Shkruaj mesazhin. Mos shkruaj emrin, numrin ose të dhëna personale.',
    placeholderMentor: 'Shkruaj përgjigjen. Mos e shkruaj emrin ose numrin e studentit.',
    send: 'Dërgo',
    sending: 'Po dërgohet…',
    failed: 'Mesazhi nuk u dërgua. Provo përsëri.',
    closed: 'Kjo bisedë është mbyllur.',
    you: 'Ti',
    mentor: 'Mentori',
    student: 'Studenti'
  }
} as const;

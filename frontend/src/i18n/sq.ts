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
    polls: 'Sondazhe dhe zgjedhje',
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

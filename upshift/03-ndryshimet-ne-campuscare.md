# 03. Çka me ndrru te CampusCare për UPSHIFT

Kontrolluar në repo më 14 dhjetor 2026 (commit `65b8c94`). Ku pajtohem me [`Genti/PLAN.md`](../Genti/PLAN.md), e shënoj "si te Genti". Rreth shtesave të mia shkruaj pse.

**P1** = duhet për pitch (deri 20 dhjetor) · **P2** = mirë me pas, për inkubim · **P3** = më vonë.

## A. Fakte nga kodi (të kontrolluara)

| Çka | Ku | Pse ka rëndësi për UPSHIFT |
| --- | --- | --- |
| UI vetëm në anglisht, pa i18n | `frontend/package.json` nuk ka bibliotekë i18n | Jurie dhe studentë shqiptarë; gjithëpërfshirja |
| Admin i lidhur me një email personal të shkruar në kod | `backend/src/services/auth.service.ts:14` (`APPROVED_ADMIN_EMAIL`) | Nuk shkallëzohet në fakultet tjetër; email personal në repo publik |
| Tokeni i hyrjes në `localStorage` | `frontend/src/services/apiClient.ts:24` | Rrezik XSS; për të dhëna mirëqenieje duhet më i sigurt |
| Nuk ka rate limiting as `helmet` | `backend/package.json` | Login dhe Silent Help mund të abuzohen |
| Regjistrimi pranon çdo email | `backend/src/services/auth.service.ts:51` | Askush nuk e garanton që përdoruesi është student i UMIB |
| Faqja më e madhe 1,658 rreshta | `frontend/src/pages/OpportunitiesPage.tsx` | Mirëmbajtje; si te Genti (P2) |
| Nuk ka CI, nuk ka PWA | nuk ka `.github/`, nuk ka manifest | Si te Genti |
| Ka demo live | `campuscare-platform.vercel.app` (nga GitHub "About") | Shumë mirë, duhet me e përdorë në pitch |

## B. Ndryshimet, sipas fokusit të UPSHIFT

### 1. Fokusi: një rrjedhë kryesore (P1, si te Genti)

Propozimi im për rrjedhën: **"Nga stresi te ndihma brenda 24 orësh"**

1. Studentja shënon stres të lartë në ExamStress para një provimi.
2. Aplikacioni e pyet butë: "A don me pyt dikë? Anonim."
3. Ajo dërgon pyetje në Silent Help (anonim).
4. Mentori i përgjigjet në chat (realtime, emri i saj mbetet i fshehur).
5. Nëse duket shqetësim serioz: shfaqet rruga e krizës (shih pikën 4).

Kjo rrjedhë përdor **vetëm module që ekzistojnë** (ExamStress, Silent Help, chat, njoftimet). Hapi 2 (lidhja ExamStress → Silent Help) është e vetmja gjë e re dhe është e vogël. Modulet tjera (Lost & Found, Hackathons, AI) i mbajmë, por nuk i tregojmë në pitch.

### 2. Shqip dhe mobile-first (P1, si te Genti)

- `react-i18next`, shqip si gjuhë kryesore, anglisht e dyta. Fillo me ekranet e rrjedhës kryesore, jo me krejt aplikacionin.
- Shkruaj tekstet në gjuhë të thjeshtë, si flasin studentët.
- **Shtesë:** struktura i18n e lejon më vonë **serbisht** dhe **turqisht**. Mitrovica ka komunitete jo-shumicë dhe UPSHIFT u jep prioritet. Në pitch: "shqip tani, gati për gjuhë tjera".
- Test në 375 px te secili ekran i rrjedhës.

### 3. Besimi: email i universitetit (P1, si te Genti)

- Lejo regjistrimin vetëm me `@umib.net` (ose domenin e saktë të studentëve; **me konfirmu cili është**).
- Për pitch mjafton kontrolli i domenit. Verifikimi me email (link) mund të jetë P2.
- Hiq `APPROVED_ADMIN_EMAIL` nga kodi: admini të jetë flag në databazë ose variabël mjedisi. (P1, sepse email personal në repo publik.)

### 4. Siguria emocionale: rruga e krizës dhe privatësia (P1)

- Ekran "Çka ruajmë dhe kush e sheh" në shqip, i shkurtër.
- Te Silent Help dhe ExamStress, një kartelë e qetë: "Nëse je në rrezik, thirr **112**" + kontakti i shërbimit të këshillimit të UMIB ose qendrës së shëndetit mendor në Mitrovicë. **Numrat dhe emrat duhet me i konfirmu me universitetin para se me i vendos.**
- Fjali e qartë: "CampusCare nuk zëvendëson ndihmën profesionale."
- Kur stresi në ExamStress është shumë i lartë disa herë rresht, shfaqe kartelën. Pa diagnozë, pa etiketa.
- **Para se me thanë në pitch "anonim"**: verifiko në kod që mentori **nuk** e sheh emrin/email-in në Silent Help dhe në chat (`docs/REALTIME_AND_CHAT.md` thotë që po; me e testu me dy llogari).

### 5. Siguria teknike (P1 për pitch-in, pjesa ime)

- `express-rate-limit` te `/auth/login`, `/auth/register`, Silent Help.
- `helmet` për header-at e sigurisë.
- P2: tokeni nga `localStorage` në cookie `httpOnly`; reset i vërtetë i fjalëkalimit.
- Pastro demo-n: asnjë fjalëkalim demo në repo, admin neutral për demonstrim.

### 6. Matja e ndikimit brenda aplikacionit (P1, shtesë)

UPSHIFT dhe donatorët duan **numra**. Shtojmë një pamje të vogël për adminin (analytics ekziston, `analytics.service.ts`) me:

- Kërkesa në Silent Help dhe % që marrin përgjigje brenda 24 orësh.
- Koha mesatare deri te përgjigjja e parë.
- Studentë që kthehen brenda 7 ditëve.
- Ndryshimi i stresit mesatar para/pas marrjes së ndihmës (vetëm të agreguar, asnjë e dhënë individuale).

### 7. Lidhja me sezonin e provimeve (P2, si te Genti)

Kalendar i provimeve i lidhur me ExamStress; njoftim i butë 3 ditë para provimit.

### 8. Kualiteti dhe dorëzimi (si te Genti)

CI në GitHub Actions (P1), ndarja e `OpportunitiesPage.tsx` dhe code splitting (P2), PWA (P2), kalim aksesueshmërie (P2), video rezervë e demos (P1; ekziston setup-i Remotion në `video/`).

## C. Çka **nuk** bëjmë para punëtorisë

- Module të reja të mëdha. Juria do proces, jo funksione.
- Refaktorim i madh i arkitekturës.
- AI e re. AI ekzistues mbetet, me etiketë "AI mund të gabojë".

## D. Ndarja (përputhet me tabelën e Gentit)

| Ndryshimi | Kush |
| --- | --- |
| Rrjedha kryesore UI, shqipja, mobile | Genti |
| CI, deploy, integrimi, review | Flutura (tech lead) |
| Email `@umib.net`, admin pa email në kod, rate limit, helmet, rruga e krizës (backend), teste | **Tringa** |
| Tekstet shqip, anketa, intervistat | Anila |
| Matjet e ndikimit për pitch, deck, video | Greza |

Secila pikë bëhet në branch të vet, p.sh. `tringa/umib-email-signup`, me PR të vogël.
